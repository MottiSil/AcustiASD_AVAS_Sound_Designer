#include "MainComponent.h"

namespace
{
    // In development, point at the Vite dev server.
    // In production, change this to a file:// URL pointing at the built /UI/dist/index.html.
    constexpr const char* kUIUrl = "http://localhost:5173";
}

//==============================================================================
MainComponent::MainComponent()
{
    addAndMakeVisible (webView);

    // Load the React frontend on startup.
    webView.goToURL (kUIUrl);

    // Set initial window size.
    setSize (1280, 800);
}

MainComponent::~MainComponent() = default;

//==============================================================================
void MainComponent::paint (juce::Graphics& g)
{
    // Solid background matching the React dark theme (slate-900 ≈ #0f172a).
    g.fillAll (juce::Colour (0xff0f172a));
}

void MainComponent::resized()
{
    // The WebBrowserComponent always fills the entire component bounds.
    webView.setBounds (getLocalBounds());
}
