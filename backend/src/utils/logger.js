/**
 * Log event to console (can be extended to log to file/database)
 * @param {Object} logData - Log data object
 */
const log = (logData) => {
  const logEntry = {
    ...logData,
    timestamp: new Date().toISOString(),
  };

  console.log(JSON.stringify(logEntry, null, 2));
};

/**
 * Log user login event
 * @param {string} userId - User ID
 * @param {boolean} success - Whether login was successful
 */
const logUserLogin = (userId, success) => {
  log({
    event: 'USER_LOGIN',
    userId,
    success,
  });
};

/**
 * Log user signup event
 * @param {string} userId - User ID
 * @param {boolean} success - Whether signup was successful
 */
const logUserSignup = (userId, success) => {
  log({
    event: 'USER_SIGNUP',
    userId,
    success,
  });
};

/**
 * Log email verification event
 * @param {string} userId - User ID
 * @param {boolean} success - Whether verification was successful
 */
const logEmailVerification = (userId, success) => {
  log({
    event: 'EMAIL_VERIFICATION',
    userId,
    success,
  });
};

/**
 * Log password reset event
 * @param {string} userId - User ID
 * @param {boolean} success - Whether reset was successful
 */
const logPasswordReset = (userId, success) => {
  log({
    event: 'PASSWORD_RESET',
    userId,
    success,
  });
};

/**
 * Log note creation event
 * @param {string} userId - User ID
 * @param {string} noteId - Note ID
 */
const logNoteCreated = (userId, noteId) => {
  log({
    event: 'NOTE_CREATED',
    userId,
    noteId,
    success: true,
  });
};

/**
 * Log note update event
 * @param {string} userId - User ID
 * @param {string} noteId - Note ID
 */
const logNoteUpdated = (userId, noteId) => {
  log({
    event: 'NOTE_UPDATED',
    userId,
    noteId,
    success: true,
  });
};

/**
 * Log note deletion event
 * @param {string} userId - User ID
 * @param {string} noteId - Note ID
 */
const logNoteDeleted = (userId, noteId) => {
  log({
    event: 'NOTE_DELETED',
    userId,
    noteId,
    success: true,
  });
};

module.exports = {
  log,
  logUserLogin,
  logUserSignup,
  logEmailVerification,
  logPasswordReset,
  logNoteCreated,
  logNoteUpdated,
  logNoteDeleted,
};
