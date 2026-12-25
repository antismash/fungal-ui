'use strict';
var gulp = require('gulp');
var browserSync = require('browser-sync').create();

gulp.task('serve', function(done) {
  browserSync.init(require('../bs-config'), done);
});
