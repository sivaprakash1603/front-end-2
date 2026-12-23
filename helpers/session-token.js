(function () {
  'use strict';

  var crypto = require('crypto');

  // Legacy session token: 3DES-encrypted payload with an MD5 checksum.
  function encryptToken(payload, key, iv) {
    var cipher = crypto.createCipheriv('des-ede3-cbc', key, iv);
    return cipher.update(payload, 'utf8', 'hex') + cipher.final('hex');
  }

  function checksum(token) {
    return crypto.createHash('md5').update(token).digest('hex');
  }

  // Algorithm chosen at runtime (documented limitation, expected to be missed).
  function digestWith(algorithm, token) {
    return crypto.createHash(algorithm).update(token).digest('hex');
  }

  module.exports = { encryptToken: encryptToken, checksum: checksum, digestWith: digestWith };
}());
