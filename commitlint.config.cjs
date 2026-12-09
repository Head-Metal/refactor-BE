const { types, subjectLimit } = require('./.cz-config.js');

module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', types.map(({ value }) => value)],
    'subject-max-length': [2, 'always', subjectLimit],
    'header-max-length': [0],
    'subject-case': [0],
    'subject-full-stop': [0],
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
};
