#pragma once

#include <juce_gui_extra/juce_gui_extra.h>

/**
 * @brief  MainComponent — the root JUCE component for AcustiASD 2.0.
 *
 * Hosts a juce::WebBrowserComponent that spans the full window, loading
 * the React/Tailwind UI served by the Vite dev server (or production build).
 */
class MainComponent : public juce::Component
{
public:
    MainComponent();
    ~MainComponent() override;

    //=========================================================================
    void paint (juce::Graphics&) override;
    void resized() override;

private:
    /** The embedded web view that renders the React frontend. */
    juce::WebBrowserComponent webView;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (MainComponent)
};
