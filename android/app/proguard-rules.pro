# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

# Keep React Native classes
-keep class com.facebook.react.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.uimanager.** { *; }
-keepclassmembers class * extends com.facebook.react.bridge.JavaScriptModule { *; }
-keepclassmembers class * extends com.facebook.react.bridge.NativeModule { *; }
-keepclassmembers class * extends com.facebook.react.uimanager.ViewManager { *; }

# Keep Document Picker (prevents release crashes)
-keep class com.reactnativedocumentpicker.** { *; }
-dontwarn com.reactnativedocumentpicker.**

# Keep gesture handler
-keep class com.swmansion.gesturehandler.** { *; }

# Keep async storage
-keep class com.reactnativecommunity.asyncstorage.** { *; }

# RNFS (if using file system)
-keep class com.rnfs.** { *; }

# Permissions
-keep class com.zoontek.rnpermissions.** { *; }

# Prevent warnings from code shrinking
-dontwarn com.facebook.react.**
-dontwarn com.swmansion.gesturehandler.**
-dontwarn com.zoontek.rnpermissions.**
-dontwarn com.rnfs.**
-dontwarn com.reactnativecommunity.asyncstorage.**