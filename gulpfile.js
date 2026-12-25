'use strict';
var fs = require('fs');
var gulp = require('gulp');

fs.readdirSync(__dirname + '/gulp').forEach(function (module) {
  if(module.endsWith('.js')){
    require(__dirname + '/gulp/' + module);
  }
})

gulp.task('build', gulp.parallel('vendor', 'js', 'html', 'less', 'css', 'static', 'favicon'));

var watchers = gulp.parallel('html:watch', 'js:watch', 'less:watch');
gulp.task('watch', gulp.series(gulp.parallel('html', 'js', 'less'), watchers));
gulp.task('server', gulp.series('build', gulp.parallel(watchers, 'serve')));
gulp.task('default', gulp.series('server'));
