"""Solace's own iPhone settings on top of the Capacitor project. Safe to re-run."""
import json, pathlib, plistlib, shutil
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
app = root/'ios/App/App'

info = plistlib.loads((app/'Info.plist').read_bytes())
info['UISupportedInterfaceOrientations'] = ['UIInterfaceOrientationPortrait']
info.pop('UISupportedInterfaceOrientations~ipad', None)
info['UIRequiredDeviceCapabilities'] = ['arm64']
info['ITSAppUsesNonExemptEncryption'] = False
(app/'Info.plist').write_bytes(plistlib.dumps(info, sort_keys=False))

collected = lambda kind: {'NSPrivacyCollectedDataType': 'NSPrivacyCollectedDataType' + kind, 'NSPrivacyCollectedDataTypeLinked': True,
    'NSPrivacyCollectedDataTypeTracking': False, 'NSPrivacyCollectedDataTypePurposes': ['NSPrivacyCollectedDataTypePurposeAppFunctionality']}
(app/'PrivacyInfo.xcprivacy').write_bytes(plistlib.dumps({
    'NSPrivacyTracking': False, 'NSPrivacyTrackingDomains': [],
    'NSPrivacyCollectedDataTypes': [collected(k) for k in ('Name', 'UserID', 'OtherUserContent')],
    'NSPrivacyAccessedAPITypes': [{'NSPrivacyAccessedAPIType': 'NSPrivacyAccessedAPICategoryUserDefaults', 'NSPrivacyAccessedAPITypeReasons': ['CA92.1']}]}))

proj = root/'ios/App/App.xcodeproj/project.pbxproj'
p = proj.read_text().replace('TARGETED_DEVICE_FAMILY = "1,2";', 'TARGETED_DEVICE_FAMILY = 1;')
if 'PrivacyInfo.xcprivacy' not in p:
    ref, build = 'A50000000000000000000001', 'A50000000000000000000002'
    p = p.replace('/* Begin PBXBuildFile section */\n', f'/* Begin PBXBuildFile section */\n\t\t{build} /* PrivacyInfo.xcprivacy in Resources */ = {{isa = PBXBuildFile; fileRef = {ref} /* PrivacyInfo.xcprivacy */; }};\n')
    p = p.replace('/* Begin PBXFileReference section */\n', f'/* Begin PBXFileReference section */\n\t\t{ref} /* PrivacyInfo.xcprivacy */ = {{isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; }};\n')
    p = p.replace('504EC30F1FED79650016851F /* Assets.xcassets in Resources */,', f'504EC30F1FED79650016851F /* Assets.xcassets in Resources */,\n\t\t\t\t{build} /* PrivacyInfo.xcprivacy in Resources */,')
    lines = p.split('\n')
    i = next(i for i, l in enumerate(lines) if l.strip().endswith('/* Info.plist */,'))
    lines.insert(i, f'\t\t\t\t{ref} /* PrivacyInfo.xcprivacy */,')
    p = '\n'.join(lines)
proj.write_text(p)

icons = app/'Assets.xcassets/AppIcon.appiconset'
Image.open(root/'native/icon.png').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(icons/'AppIcon-512@2x.png')
shutil.rmtree(app/'Assets.xcassets/Splash.imageset', ignore_errors=True)
# a plain sky-coloured launch screen: nothing flashes before the app's own opening animation
(app/'Base.lproj/LaunchScreen.storyboard').write_text('''<?xml version="1.0" encoding="UTF-8"?>
<document type="com.apple.InterfaceBuilder3.CocoaTouch.Storyboard.XIB" version="3.0" toolsVersion="17132" targetRuntime="iOS.CocoaTouch" propertyAccessControl="none" useAutolayout="YES" launchScreen="YES" useTraitCollections="YES" useSafeAreas="YES" colorMatched="YES" initialViewController="01J-lp-oVM">
    <device id="retina4_7" orientation="portrait" appearance="light"/>
    <dependencies>
        <deployment identifier="iOS"/>
        <plugIn identifier="com.apple.InterfaceBuilder.IBCocoaTouchPlugin" version="17105"/>
    </dependencies>
    <scenes>
        <scene sceneID="EHf-IW-A2E">
            <objects>
                <viewController id="01J-lp-oVM" sceneMemberID="viewController">
                    <view key="view" contentMode="scaleToFill" id="snD-IY-ifK">
                        <rect key="frame" x="0.0" y="0.0" width="375" height="667"/>
                        <autoresizingMask key="autoresizingMask" widthSizable="YES" heightSizable="YES"/>
                        <color key="backgroundColor" red="0.749" green="0.902" blue="0.969" alpha="1" colorSpace="custom" customColorSpace="sRGB"/>
                    </view>
                </viewController>
                <placeholder placeholderIdentifier="IBFirstResponder" id="iYj-Kq-Ea1" sceneMemberID="firstResponder"/>
            </objects>
        </scene>
    </scenes>
</document>
''')

d = app/'AppDelegate.swift'; s = d.read_text()
if 'AVFoundation' not in s:
    s = s.replace('import UIKit\n', 'import UIKit\nimport AVFoundation\n').replace('        return true\n',
        '        // same as the earlier app: its sounds play even with the silent switch on, without stopping your music\n'
        '        try? AVAudioSession.sharedInstance().setCategory(.playback, options: [.mixWithOthers])\n        return true\n', 1)
    d.write_text(s)
