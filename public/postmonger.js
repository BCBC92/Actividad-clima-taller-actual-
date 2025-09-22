;
(function(root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof exports === 'object') {
    module.exports = factory();
  } else {
    root.Postmonger = factory();
  }
}(this, function() {
  var Postmonger = function() {
    var Postmonger = this;

    // Postmonger.version
    Postmonger.version = '0.0.16';

    // Postmonger.noConflict
    Postmonger.noConflict = function() {
      return Postmonger;
    };

    var _bridge = {};
    var _events = {};
    var _connections = {};
    var _connection = null;
    var _payload = {};
    var _validators = {};
    var _queue = [];
    var _queued = false;

    var setConnection = function(connection) {
      _connection = connection;
    };

    var getConnection = function() {
      return _connection;
    };

    var setConnections = function(connections) {
      _connections = connections;
    };

    var getConnections = function() {
      return _connections;
    };

    var setPayload = function(payload) {
      _payload = payload;
    };

    var getPayload = function() {
      return _payload;
    };

    _bridge.call = function(method, value) {
      var connection = getConnection();
      var str = JSON.stringify({
        method: method,
        value: value || null,
        token: connection.token || null
      });

      if (connection.type === 'window') {
        connection.win.postMessage(str, connection.origin);
      }
    };

    var connect = function(connection) {
      setConnection(connection);
      var connections = getConnections();
      connections[connection.id] = connection;
      setConnections(connections);
    };

    var disconnect = function(id) {
      var connections = getConnections();
      delete connections[id];
      setConnections(connections);
    };

    var onEvent = function(callback, once) {
      var id = 'i' + (new Date()).getTime();
      _events[id] = {
        cb: callback,
        once: once || false
      };
      return id;
    };

    var removeEvent = function(id) {
      delete _events[id];
    };

    var process = function() {
      if (!_queue.length || _queued) {
        return;
      }

      _queued = true;
      var queued = _queue.shift();
      var connection = getConnection();

      var done = function(value) {
        _queued = false;

        if (queued.next) {
          queued.next.apply(null, [value]);
        }

        process();
      };

      if (!connection && queued.method !== 'ready') {
        _queue.unshift(queued);
        _queued = false;
        return;
      }

      var received = false;
      var execute = function() {
        if (received) {
          return;
        }

        received = true;

        if (!queued.sync) {
          done();
        }

        _bridge.call(queued.method, queued.value);
      };

      if (queued.sync) {
        queued.id = onEvent(function(value) {
          done(value);
        }, true);
      }

      if (typeof(queued.value) === 'object' && queued.value !== null) {
        queued.value.id = queued.id;
      } else {
        queued.value = {
          id: queued.id,
          value: queued.value
        };
      }

      if (_validators[queued.method]) {
        _validators[queued.method].apply(null, [queued.value, execute]);
      } else {
        execute();
      }
    };

    var queue = function(method, value, next, sync) {
      _queue.push({
        method: method,
        value: value,
        next: next || null,
        sync: sync || false
      });
      process();
    };

    var receive = function(e) {
      var message;

      try {
        message = JSON.parse(e.data);
      } catch (err) {
        // Just ignore non-JSON messages
        return;
      }

      if (!message.method) {
        return;
      }

      var events = [];
      var remaining = [];

      for (var i in _events) {
        if (message.method.search(i) > -1) {
          events.push(_events[i]);
          if (_events[i].once) {
            removeEvent(i);
          }
        }
      }

      for (var i = 0; i < events.length; i++) {
        var event = events[i];

        if (typeof(event.cb) === 'function') {
          if (message.value && typeof(message.value) !== 'undefined') {
            event.cb(message.value);
          } else {
            event.cb();
          }
        }
      }
    };

    var Session = function(options) {
      var Session = this;
      options = options || {};

      Session.id = 's' + (new Date()).getTime();

      Session.on = function(method, callback, once) {
        if (typeof(method) === 'object') {
          for (var i in method) {
            onEvent(method[i], callback || false);
          }
        } else {
          var id = onEvent(callback, once || false);
          var obj = {};
          obj[method] = id;
          Session.trigger('addEventListener', obj);
        }

        return Session;
      };

      Session.trigger = function(method, value, next) {
        queue(method, value, next, false);
        return Session;
      };

      Session.sync = function(method, value, next) {
        queue(method, value, next, true);
        return Session;
      };

      Session.end = function(next) {
        queue('destroy', null, next);
        delete Postmonger.sessions[Session.id];
        setConnection(null);
      };

      connect({
        id: Session.id,
        type: 'postmonger'
      });

      return Session;
    };

    Postmonger.sessions = {};
    Postmonger.Session = Session;

    Postmonger.on = function(method, callback, once) {
      if (typeof(method) === 'object') {
        for (var i in method) {
          onEvent(method[i], callback || false);
        }
      } else {
        onEvent(callback, once || false);
      }
    };

    Postmonger.trigger = function(method, value, next) {
      queue(method, value, next, false);
    };

    Postmonger.sync = function(method, value, next) {
      queue(method, value, next, true);
    };

    window.addEventListener('message', receive, false);
    return Postmonger;
  };

  return Postmonger();
}));