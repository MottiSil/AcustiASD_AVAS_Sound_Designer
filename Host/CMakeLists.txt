cmake_minimum_required(VERSION 3.22)
project(AcustiASD_Host VERSION 2.0.0)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# ── Fetch JUCE 8 ─────────────────────────────────────────────────────────────
include(FetchContent)
FetchContent_Declare(
    JUCE
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG        8.0.4
    GIT_SHALLOW    TRUE
)
FetchContent_MakeAvailable(JUCE)

# ── 1. Core App Definition ────────────────────────────────────────────────────
# NEEDS_WEBVIEW2 tells CMake to fetch the Microsoft.Web.WebView2 NuGet package
juce_add_gui_app(AcustiASD_Host
    PRODUCT_NAME        "AcustiASD 2.0"
    VERSION             "2.0.0"
    COMPANY_NAME        "AcustiASD"
    BUNDLE_ID           "com.acustiasd.avas-sound-designer"
    NEEDS_WEBVIEW2      TRUE # CRITICAL FOR WINDOWS: fetches WebView2 NuGet package
)

# ── Source files ──────────────────────────────────────────────────────────────
target_sources(AcustiASD_Host
    PRIVATE
        MainComponent.cpp
        MainComponent.h
)

# ── 2. Module Linking ─────────────────────────────────────────────────────────
# juce_gui_extra is mandatory — this is where juce::WebBrowserComponent lives
target_link_libraries(AcustiASD_Host
    PRIVATE
        juce::juce_core
        juce::juce_events
        juce::juce_graphics
        juce::juce_data_structures
        juce::juce_gui_basics
        juce::juce_gui_extra          # CRITICAL: WebBrowserComponent lives here
        juce::juce_audio_basics
        juce::juce_audio_devices
        juce::juce_audio_formats
        juce::juce_audio_processors
        juce::juce_audio_utils
)

# ── 3. Preprocessor Flags ─────────────────────────────────────────────────────
target_compile_definitions(AcustiASD_Host
    PUBLIC
        JUCE_WEB_BROWSER=1                            # CRITICAL: compiles WebBrowser classes
        JUCE_USE_WIN_WEBVIEW2_WITH_STATIC_LINKING=1   # CRITICAL FOR WINDOWS: bakes loader into .exe
        JUCE_GLOBAL_CATCH_EXCEPTIONS=1
)
