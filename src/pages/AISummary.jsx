import { useState } from "react";
import { MdAutoAwesome, MdClear } from "react-icons/md";
import DashboardLayout from "../layouts/DashboardLayout";
import PageHeader from "../components/layout/PageHeader";
import Button from "../components/common/Button";

const AISummary = () => {
  const [inputText, setInputText] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateSummary = () => {
    if (!inputText.trim()) return;

    setLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      setSummary({
        summary:
          "This task involves designing and implementing a comprehensive dashboard system that consolidates key metrics and provides actionable insights. The implementation requires careful attention to UI/UX principles and performance optimization.",
        keyPoints: [
          "Dashboard consolidation of metrics and analytics",
          "User interface design following modern SaaS principles",
          "Performance optimization for data rendering",
          "Real-time data synchronization capabilities",
          "Integration with existing backend systems",
        ],
        nextSteps: [
          "Review dashboard design mockups with the team",
          "Set up development environment and dependencies",
          "Create database schema for metrics storage",
          "Implement core dashboard components",
          "Add real-time data visualization features",
        ],
      });
      setLoading(false);
    }, 1500);
  };

  const handleClear = () => {
    setInputText("");
    setSummary(null);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="AI Summary Generator"
        description="Use AI to generate intelligent summaries of your tasks and projects"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paste Task Description
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your task description or project details here..."
                rows="10"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={generateSummary}
                disabled={!inputText.trim() || loading}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <MdAutoAwesome size={18} />
                {loading ? "Generating..." : "Generate Summary"}
              </Button>
              <Button
                variant="secondary"
                onClick={handleClear}
                className="flex items-center justify-center gap-2"
              >
                <MdClear size={18} />
              </Button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900">
              <span className="font-medium">💡 Tip:</span> Paste detailed task
              descriptions, project briefs, or meeting notes for best results.
            </p>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          {summary ? (
            <>
              {/* Summary */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-3">Summary</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {summary.summary}
                </p>
              </div>

              {/* Key Points */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-3">Key Points</h3>
                <ul className="space-y-2">
                  {summary.keyPoints.map((point, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm text-gray-700"
                    >
                      <span className="font-bold text-blue-600 flex-shrink-0">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggested Next Steps */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-3">
                  Suggested Next Steps
                </h3>
                <ol className="space-y-2">
                  {summary.nextSteps.map((step, index) => (
                    <li key={index} className="flex gap-3 text-sm text-gray-700">
                      <span className="font-bold text-green-600 flex-shrink-0">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          ) : (
            <div className="bg-gray-50 rounded-xl border border-gray-200 border-dashed p-12 text-center">
              <MdAutoAwesome size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-600 font-medium">
                AI summary will appear here
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Paste your content and click "Generate Summary"
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AISummary;
