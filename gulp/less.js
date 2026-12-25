'use strict';
var gulp = require('gulp');
var less = require('gulp-less');

var sources = 'app/**/*.less';

gulp.task('less', function() {
  return gulp.src(sources)
    .pipe(less({ sourceMap: { sourceMapFileInline: true, outputSourceFiles: true } }))
    .pipe(gulp.dest('dist/'));
});

gulp.task('less:watch', function() {
  return gulp.watch(sources, gulp.series('less'));
});
