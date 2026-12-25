'use strict';
var gulp = require('gulp');
var lite = require('lite-server');

gulp.task('serve', function(done) {
  lite.server({}, done);
});
