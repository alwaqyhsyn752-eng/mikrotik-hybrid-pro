package com.mikrotikhybridapp;
import com.facebook.react.bridge.*;
import com.chaquo.python.PyObject;
import com.chaquo.python.Python;
import com.chaquo.python.android.AndroidPlatform;

public class NativeBridge extends ReactContextBaseJavaModule {
    static { System.loadLibrary("native-lib"); }
    public NativeBridge(ReactApplicationContext context) {
        super(context);
        if (!Python.isStarted()) Python.start(new AndroidPlatform(context));
    }
    @Override public String getName() { return "NativeBridge"; }

    @ReactMethod
    public void runHybridTask(String url, Promise promise) {
        try {
            String cppRes = executeCppLogic(url);
            PyObject pyModule = Python.getInstance().getModule("network_logic");
            String pyRes = pyModule.callAttr("verify_network", url).toString();
            promise.resolve(cppRes + "\n" + pyRes);
        } catch (Exception e) { promise.reject("ERR", e); }
    }
    public native String executeCppLogic(String url);
}
