'use strict';
var gulp = require('gulp');
var concat = require('gulp-concat');
var sort = require('gulp-sort');

var sources = ['app/**/*.js', '!app/**/*.spec.js'];

gulp.task('js', function () {
  return gulp.src(sources)
    .pipe(sort())
    .pipe(concat('app.js'))
    .pipe(gulp.dest('dist/'));
});

gulp.task('js:watch', function() {
  return gulp.watch(sources, gulp.series('js'));
});
