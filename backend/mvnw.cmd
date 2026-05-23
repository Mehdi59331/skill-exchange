@echo off
setlocal

set DIRNAME=%~dp0
set DIRNAME=%DIRNAME:~0,-1%

set WRAPPER_JAR="%DIRNAME%\.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_CLASS=org.apache.maven.wrapper.MavenWrapperMain

java "-Dmaven.multiModuleProjectDirectory=%DIRNAME%" -classpath %WRAPPER_JAR% %WRAPPER_CLASS% %*
if ERRORLEVEL 1 exit /b 1

endlocal
