'use strict';
var gulp = require('gulp');

var sources = 'app/images/**';

gulp.task('static', function() {
  return gulp.src(sources, { encoding: false })
    .pipe(gulp.dest('dist/images/'));
})
