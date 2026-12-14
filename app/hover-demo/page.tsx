"use client"

import { useState } from "react"
import { RadialGlowHover } from "@/components/radial-glow-hover"

export default function HoverDemo() {
  const [activeTab, setActiveTab] = useState("buttons")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Radial Gradient Glow Hover Effect</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-12">
          <div className="flex space-x-4 mb-8 border-b pb-4">
            <button
              className={`px-4 py-2 rounded-md ${activeTab === "buttons" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
              onClick={() => setActiveTab("buttons")}
            >
              Buttons
            </button>
            <button
              className={`px-4 py-2 rounded-md ${activeTab === "cards" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
              onClick={() => setActiveTab("cards")}
            >
              Cards
            </button>
            <button
              className={`px-4 py-2 rounded-md ${activeTab === "text" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
              onClick={() => setActiveTab("text")}
            >
              Text
            </button>
            <button
              className={`px-4 py-2 rounded-md ${activeTab === "custom" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
              onClick={() => setActiveTab("custom")}
            >
              Custom
            </button>
          </div>

          {activeTab === "buttons" && (
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold mb-6">Button Examples</h2>

              <div className="flex flex-wrap gap-6">
                {/* Default Button */}
                <RadialGlowHover>
                  <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-sm hover:shadow-md transition-all duration-300">
                    Default Button
                  </button>
                </RadialGlowHover>

                {/* Primary Button */}
                <RadialGlowHover glowColor="#7F5FA7" glowOpacity={0.7}>
                  <button className="px-6 py-3 bg-purple-600 text-white rounded-md shadow-sm hover:shadow-md transition-all duration-300">
                    Primary Button
                  </button>
                </RadialGlowHover>

                {/* Outline Button */}
                <RadialGlowHover glowSize={120}>
                  <button className="px-6 py-3 border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-md hover:bg-purple-50 dark:hover:bg-gray-700 transition-all duration-300">
                    Outline Button
                  </button>
                </RadialGlowHover>

                {/* Icon Button */}
                <RadialGlowHover glowSize={100} glowOpacity={0.8}>
                  <button className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </RadialGlowHover>
              </div>
            </div>
          )}

          {activeTab === "cards" && (
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold mb-6">Card Examples</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Simple Card */}
                <RadialGlowHover glowSize={250} glowOpacity={0.5}>
                  <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                    <h3 className="text-lg font-medium mb-2">Simple Card</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Hover over this card to see the radial gradient glow effect.
                    </p>
                  </div>
                </RadialGlowHover>

                {/* Image Card */}
                <RadialGlowHover glowSize={300} glowOpacity={0.6}>
                  <div className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="h-48 bg-purple-200 dark:bg-purple-900 flex items-center justify-center">
                      <span className="text-purple-800 dark:text-purple-200">Image Placeholder</span>
                    </div>
                    <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-medium mb-2">Image Card</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        A card with an image and the radial glow effect.
                      </p>
                    </div>
                  </div>
                </RadialGlowHover>
              </div>
            </div>
          )}

          {activeTab === "text" && (
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold mb-6">Text Examples</h2>

              <div className="space-y-6">
                {/* Heading */}
                <RadialGlowHover glowSize={200} glowOpacity={0.5}>
                  <h3 className="text-3xl font-bold inline-block">Hover over this heading</h3>
                </RadialGlowHover>

                {/* Link */}
                <div className="space-x-2">
                  <span>Check out our </span>
                  <RadialGlowHover className="inline-block" glowSize={80} glowOpacity={0.7}>
                    <a href="#" className="text-purple-600 dark:text-purple-400 hover:underline">
                      documentation
                    </a>
                  </RadialGlowHover>
                  <span> for more information.</span>
                </div>

                {/* Paragraph with inline effect */}
                <p className="text-gray-600 dark:text-gray-300">
                  This is a paragraph with
                  <RadialGlowHover className="inline-block mx-1" glowSize={100}>
                    <span className="text-purple-600 dark:text-purple-400 font-medium">highlighted text</span>
                  </RadialGlowHover>
                  that shows the glow effect when hovered.
                </p>
              </div>
            </div>
          )}

          {activeTab === "custom" && (
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold mb-6">Custom Examples</h2>

              <div className="space-y-6">
                {/* Custom color */}
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-4">Custom Colors</h3>
                  <div className="flex flex-wrap gap-4">
                    <RadialGlowHover glowColor="#7F5FA7" glowOpacity={0.7}>
                      <div className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-md">
                        Deep Lavender
                      </div>
                    </RadialGlowHover>

                    <RadialGlowHover glowColor="#FF6B6B" glowOpacity={0.7}>
                      <div className="px-4 py-2 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-md">
                        Coral Red
                      </div>
                    </RadialGlowHover>

                    <RadialGlowHover glowColor="#4ECDC4" glowOpacity={0.7}>
                      <div className="px-4 py-2 bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 rounded-md">
                        Teal
                      </div>
                    </RadialGlowHover>

                    <RadialGlowHover glowColor="#FFD166" glowOpacity={0.7}>
                      <div className="px-4 py-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-md">
                        Yellow
                      </div>
                    </RadialGlowHover>
                  </div>
                </div>

                {/* Custom sizes */}
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-4">Custom Sizes</h3>
                  <div className="flex flex-wrap gap-4 items-center">
                    <RadialGlowHover glowSize={80} glowOpacity={0.7}>
                      <div className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md">Small</div>
                    </RadialGlowHover>

                    <RadialGlowHover glowSize={150} glowOpacity={0.7}>
                      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-md">Medium</div>
                    </RadialGlowHover>

                    <RadialGlowHover glowSize={250} glowOpacity={0.7}>
                      <div className="px-6 py-3 bg-gray-100 dark:bg-gray-700 rounded-md">Large</div>
                    </RadialGlowHover>
                  </div>
                </div>

                {/* Custom blend modes */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Custom Blend Modes</h3>
                  <div className="flex flex-wrap gap-4">
                    <RadialGlowHover mixBlendMode="soft-light">
                      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-md">Soft Light</div>
                    </RadialGlowHover>

                    <RadialGlowHover mixBlendMode="screen">
                      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-md">Screen</div>
                    </RadialGlowHover>

                    <RadialGlowHover mixBlendMode="overlay">
                      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-md">Overlay</div>
                    </RadialGlowHover>

                    <RadialGlowHover mixBlendMode="color-dodge">
                      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-md">Color Dodge</div>
                    </RadialGlowHover>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Implementation Details</h2>

          <div className="prose dark:prose-invert max-w-none">
            <p>
              The radial gradient glow hover effect is implemented using a combination of React, Framer Motion, and CSS.
              The effect creates a soft, radial gradient that follows the user's cursor when hovering over an element.
            </p>

            <h3>Key Features:</h3>
            <ul>
              <li>Smooth cursor tracking with easing</li>
              <li>Customizable glow color (default: deep lavender #7F5FA7)</li>
              <li>Adjustable glow size and opacity</li>
              <li>Configurable blend mode for different visual effects</li>
              <li>Soft blur filter for more natural blending</li>
              <li>Works with any content (buttons, cards, text, etc.)</li>
            </ul>

            <h3>Usage:</h3>
            <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-md overflow-auto">
              {`<RadialGlowHover 
  glowColor="#7F5FA7"
  glowSize={150}
  glowOpacity={0.6}
  mixBlendMode="soft-light"
>
  <button>Hover me</button>
</RadialGlowHover>`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
