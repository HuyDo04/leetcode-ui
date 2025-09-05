import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Icon from "../../components/Icon";
import styles from "./ProblemDetail.module.scss";
import { useNavigate } from "react-router-dom";

const ProblemDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [problem, setProblem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // UI States
    const [activeTab, setActiveTab] = useState("description");
    const [showHints, setShowHints] = useState(false);
    const [currentHintIndex, setCurrentHintIndex] = useState(0);
    const [code, setCode] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState("javascript");
    const [testResults, setTestResults] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch problem data
    useEffect(() => {
        fetchProblemData();
    }, [id]);

    const fetchProblemData = async () => {
        try {
            setLoading(true);
            // Check if id is a number (ID) or string (slug)
            const isNumeric = /^\d+$/.test(id);
            const endpoint = isNumeric
                ? `http://localhost:3001/api/problems/${id}?include_test_cases=true&include_hints=true&include_starters=true&include_examples=true`
                : `http://localhost:3001/api/problems/slug/${id}?include_test_cases=true&include_hints=true&include_starters=true&include_examples=true`;

            const response = await fetch(endpoint);
            const data = await response.json();

            if (data.success) {
                setProblem(data.data.problem);
                // Set starter code
                const jsStarter = data.data.problem.starters?.find(s => s.language.slug === 'javascript');
                if (jsStarter) {
                    setCode(jsStarter.starter_code);
                }
            } else {
                setError(data.message || 'Failed to load problem');
            }
        } catch (err) {
            setError('Network error');
            console.error('Error fetching problem:', err);
        } finally {
            setLoading(false);
        }
    };

    const runCode = async () => {
        if (!code.trim()) {
            alert('Please write some code first!');
            return;
        }

        setIsRunning(true);
        setTestResults(null);

        try {
            // Determine if we need to use problem ID or slug
            console.log("id", id);
            const isNumeric = /^\d+$/.test(id);
            const endpoint = isNumeric
                ? `http://localhost:3001/api/problems/${id}/run`
                : `http://localhost:3001/api/problems/slug/${id}/run`;

            // Send code to backend for execution
            console.log("endpoint", endpoint);
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    code: code,
                    language_id: 1 // JavaScript
                })
            });

            console.log("response", response);

            const data = await response.json();

            console.log("data", data);

            if (!data.success) {
                throw new Error(data.message || 'Failed to run code');
            }
            // Transform results to match frontend format
            const results = data.data.results.map((result, index) => ({
                testCase: index + 1,
                input: result.input,
                expected: result.expected,
                output: result.output,
                passed: result.passed,
                error: result.error
            }));
            setTestResults(results);

        } catch (err) {
            console.error('Error running code:', err);
            alert('Failed to run code. Please try again.');
        } finally {
            setIsRunning(false);
        }
    };



    const submitCode = async () => {
        if (!testResults || !testResults.every(r => r.passed)) {
            alert('Please run your code and ensure all test cases pass before submitting!');
            return;
        }

        setIsSubmitting(true);

        try {
            // Determine if we need to use problem ID or slug
            let problemId = id;
            if (!/^\d+$/.test(id)) {
                // If id is a slug, we need to get the actual problem ID
                if (problem && problem.id) {
                    problemId = problem.id;
                } else {
                    throw new Error('Problem ID not found');
                }
            }

            const response = await fetch('http://localhost:3001/api/submissions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: 1, // Mock user ID
                    problem_id: parseInt(problemId),
                    language_id: 1, // JavaScript
                    source_code: code
                })
            });

            const data = await response.json();

            if (data.success) {
                alert('Code submitted successfully! 🎉');
                navigate("/")
            } else {
                throw new Error(data.message || 'Submission failed');
            }
        } catch (err) {
            console.error('Error submitting code:', err);
            alert('Failed to submit code. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const showNextHint = () => {
        if (currentHintIndex < problem.hints.length - 1) {
            setCurrentHintIndex(currentHintIndex + 1);
        }
    };

    if (loading) {
        return (
            <div className={styles.problemDetail}>
                <div className={styles.loading}>
                    <Icon name="spinner" size="lg" />
                    <p>Loading problem...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.problemDetail}>
                <div className={styles.error}>
                    <Icon name="exclamation-triangle" size="lg" />
                    <p>Error: {error}</p>
                    <button onClick={fetchProblemData} className={styles.retryBtn}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!problem) {
        return (
            <div className={styles.problemDetail}>
                <div className={styles.error}>
                    <p>Problem not found</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.problemDetail}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContainer}>
                    <div className={styles.headerLeft}>
                        <h1 className={styles.title}>{problem.title}</h1>
                        <span className={`${styles.difficulty} ${styles[problem.difficulty]}`}>
                            {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                        </span>
                    </div>
                    <div className={styles.headerRight}>
                        <button
                            onClick={submitCode}
                            disabled={isSubmitting || !testResults?.every(r => r.passed)}
                            className={styles.submitBtn}
                        >
                            {isSubmitting ? (
                                <>
                                    <Icon name="spinner" size="sm" />
                                    <span>Submitting...</span>
                                </>
                            ) : (
                                <>
                                    <span>🏆</span>
                                    <span>Submit</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            <div className={styles.content}>
                {/* Left Panel */}
                <div className={styles.leftPanel}>
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${activeTab === 'description' ? styles.active : ''}`}
                            onClick={() => setActiveTab('description')}
                        >
                            <Icon name="file-text" size="sm" />
                            Description
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'hints' ? styles.active : ''}`}
                            onClick={() => setActiveTab('hints')}
                        >
                            <Icon name="lightbulb" size="sm" />
                            Hints ({problem.hints?.length || 0})
                        </button>
                    </div>

                    <div className={styles.tabContent}>
                        {activeTab === 'description' && (
                            <div className={styles.description}>
                                <div className={styles.problemDescription}>
                                    <pre>{problem.description}</pre>
                                </div>

                                {problem.examples && problem.examples.length > 0 && (
                                    <div className={styles.examples}>
                                        <h3>Examples:</h3>
                                        {problem.examples.map((example, index) => (
                                            <div key={example.id} className={styles.example}>
                                                <h4>Example {index + 1}:</h4>
                                                <div className={styles.exampleContent}>
                                                    <p><strong>Input:</strong> {example.input}</p>
                                                    <p><strong>Output:</strong> {example.output}</p>
                                                    {example.explanation && (
                                                        <p><strong>Explanation:</strong> {example.explanation}</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'hints' && (
                            <div className={styles.hints}>
                                {problem.hints && problem.hints.length > 0 ? (
                                    <div>
                                        {problem.hints.slice(0, currentHintIndex + 1).map((hint, index) => (
                                            <div key={hint.id} className={styles.hint}>
                                                <div className={styles.hintHeader}>
                                                    <Icon name="lightbulb" size="sm" />
                                                    <span>Hint {index + 1}</span>
                                                    {hint.title && <span>: {hint.title}</span>}
                                                </div>
                                                <div className={styles.hintContent}>
                                                    {hint.content}
                                                </div>
                                            </div>
                                        ))}

                                        {currentHintIndex < problem.hints.length - 1 && (
                                            <button
                                                onClick={showNextHint}
                                                className={styles.nextHintBtn}
                                            >
                                                <Icon name="plus" size="sm" />
                                                Show Next Hint
                                            </button>
                                        )}
                                    </div>
                                ) : (
                                    <p>No hints available for this problem.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Panel */}
                <div className={styles.rightPanel}>
                    <div className={styles.codeEditor}>
                        <div className={styles.editorHeader}>
                            <select
                                value={selectedLanguage}
                                onChange={(e) => setSelectedLanguage(e.target.value)}
                                className={styles.languageSelect}
                            >
                                <option value="javascript">JavaScript</option>
                                <option value="python">Python</option>
                            </select>

                            <div className={styles.editorActions}>
                                <button
                                    onClick={runCode}
                                    disabled={isRunning}
                                    className={styles.runBtn}
                                >
                                    {isRunning ? (
                                        <>
                                            <Icon name="spinner" size="sm" />
                                            <span>Running...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Icon name="play" size="sm" />
                                            <span>Run</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className={styles.editor}>
                            <textarea
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className={styles.codeTextarea}
                                placeholder="Write your code here..."
                                spellCheck="false"
                            />
                        </div>
                    </div>

                    {/* Test Results */}
                    {testResults && (
                        <div className={styles.testResults}>
                            <h3>Test Results:</h3>
                            {testResults.map((result, index) => (
                                <div
                                    key={index}
                                    className={`${styles.testResult} ${result.passed ? styles.passed : styles.failed}`}
                                >
                                    <div className={styles.testHeader}>
                                        <Icon name={result.passed ? "check" : "times"} size="sm" />
                                        <span>Test Case {result.testCase}</span>
                                        <span className={styles.status}>
                                            {result.passed ? "PASSED" : "FAILED"}
                                        </span>
                                    </div>
                                    <div className={styles.testDetails}>
                                        <p><strong>Input:</strong> {result.input}</p>
                                        <p><strong>Expected:</strong> {result.expected}</p>
                                        <p><strong>Output:</strong> {result.output}</p>
                                        {result.error && (
                                            <p className={styles.error}><strong>Error:</strong> {result.error}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProblemDetail;