require "json"

# Expo and React Native discover the Swift package through this podspec.
if defined?(use_react_native!)
  raise Pod::Informative, "MapsIndoors Google Maps requires Swift Package Manager on iOS. Enable SwiftPM in your React Native or Expo app; see the module README."
end

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name = "react-native-maps-indoors-google-maps"
  s.version = package["version"]
  s.summary = package["description"]
  s.homepage = package["repository"]["baseUrl"]
  s.license = { :type => "MIT", :file => "LICENSE" }
  s.authors = { "MapsPeople" => "info@mapspeople.com" }
  s.source = { :git => package["repository"]["baseUrl"] + ".git", :tag => s.version.to_s }
  s.platforms = { :ios => "16.0" }
  s.preserve_paths = "Package.swift"
end
