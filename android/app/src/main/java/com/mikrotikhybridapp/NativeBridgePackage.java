package com.mikrotikhybridapp;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;
import java.util.*;
public class NativeBridgePackage implements ReactPackage {
    @Override public List<NativeModule> createNativeModules(ReactApplicationContext rc) {
        return Collections.singletonList(new NativeBridge(rc));
    }
    @Override public List<ViewManager> createViewManagers(ReactApplicationContext rc) {
        return Collections.emptyList();
    }
}
