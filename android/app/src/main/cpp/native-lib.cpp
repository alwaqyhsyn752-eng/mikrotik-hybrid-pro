#include <jni.h>
#include <string>
extern "C" JNIEXPORT jstring JNICALL
Java_com_mikrotikhybridapp_NativeBridge_executeCppLogic(JNIEnv* env, jobject, jstring url) {
    const char* nativeString = env->GetStringUTFChars(url, 0);
    std::string result = "C++: Checked URL -> ";
    result += nativeString;
    env->ReleaseStringUTFChars(url, nativeString);
    return env->NewStringUTF(result.c_str());
}
