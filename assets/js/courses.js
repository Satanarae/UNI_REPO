/* =========================================================
   Uni Hub · courses.js
   The one list of every course and page. The top bar, sidebar,
   pager and hub home page are all built from this.
   To add a page: add it here and create <id>.html in the course folder.
   ========================================================= */
window.UNI_HUB = {
  "courses": [
    {
      "id": "analysis-2",
      "path": "courses/analysis-2/",
      "title": "Mathematical Analysis II",
      "short": "Analysis II",
      "kicker": "Lists 1–6",
      "desc": "Improper integrals, the Laplace transform, functions of two variables, partial derivatives, gradient, extrema and double integrals, plus a one-variable toolbox.",
      "footer": "Built from Mathematical Analysis II, Lists 1–6. Worksheet answers and extra examples checked numerically.",
      "groups": [
        {
          "label": "",
          "pages": [
            {
              "id": "index",
              "title": "Overview"
            }
          ]
        },
        {
          "label": "Topics",
          "pages": [
            {
              "id": "improper-integrals",
              "title": "Improper integrals"
            },
            {
              "id": "laplace",
              "title": "Laplace transform"
            },
            {
              "id": "surfaces",
              "title": "Surfaces"
            },
            {
              "id": "limits",
              "title": "Limits"
            },
            {
              "id": "partial-derivatives",
              "title": "Partial derivatives"
            },
            {
              "id": "gradient",
              "title": "Gradient"
            },
            {
              "id": "extrema",
              "title": "Extrema"
            },
            {
              "id": "multiple-integrals",
              "title": "Double integrals"
            }
          ]
        },
        {
          "label": "Toolbox",
          "pages": [
            {
              "id": "derivatives",
              "title": "Derivatives"
            },
            {
              "id": "integrals",
              "title": "Integrals"
            },
            {
              "id": "identities",
              "title": "Identities"
            },
            {
              "id": "vectors",
              "title": "Vectors"
            }
          ]
        }
      ]
    },
    {
      "id": "math-for-electronics",
      "path": "courses/math-for-electronics/",
      "title": "Math for Electronics",
      "short": "Math for Electronics",
      "kicker": "Lists 0–5",
      "desc": "A calculus refresher, then probability: counting, conditional probability, random variables, expectation, the named distributions, joint distributions, covariance and the limit theorems.",
      "footer": "Built from Math for Electronics, Lists 0–5. Try each exercise first, then open the solution.",
      "groups": [
        {
          "label": "",
          "pages": [
            {
              "id": "index",
              "title": "Overview"
            }
          ]
        },
        {
          "label": "Calculus",
          "pages": [
            {
              "id": "functions",
              "title": "Functions"
            },
            {
              "id": "derivatives",
              "title": "Derivatives"
            },
            {
              "id": "integrals",
              "title": "Integrals"
            },
            {
              "id": "statistics",
              "title": "Descriptive statistics"
            }
          ]
        },
        {
          "label": "Probability",
          "pages": [
            {
              "id": "events",
              "title": "Sample spaces & events"
            },
            {
              "id": "counting",
              "title": "Counting"
            },
            {
              "id": "probability",
              "title": "Probability rules"
            },
            {
              "id": "conditional",
              "title": "Conditional probability & independence"
            }
          ]
        },
        {
          "label": "Random variables",
          "pages": [
            {
              "id": "discrete",
              "title": "Discrete random variables"
            },
            {
              "id": "continuous",
              "title": "Continuous random variables"
            },
            {
              "id": "cdf",
              "title": "Cumulative distribution functions"
            }
          ]
        },
        {
          "label": "Expectation & distributions",
          "pages": [
            {
              "id": "expectation",
              "title": "Expected value"
            },
            {
              "id": "variance",
              "title": "Variance & quantiles"
            },
            {
              "id": "chebyshev",
              "title": "Chebyshev's inequality"
            },
            {
              "id": "discrete-dist",
              "title": "Bernoulli, binomial & Poisson"
            },
            {
              "id": "continuous-dist",
              "title": "Uniform, normal & exponential"
            }
          ]
        },
        {
          "label": "Joint distributions",
          "pages": [
            {
              "id": "choosing",
              "title": "Choosing a distribution"
            },
            {
              "id": "joint",
              "title": "Joint distributions & independence"
            },
            {
              "id": "covariance",
              "title": "Covariance & correlation"
            }
          ]
        },
        {
          "label": "Limit theorems",
          "pages": [
            {
              "id": "large-numbers",
              "title": "Law of large numbers"
            },
            {
              "id": "clt",
              "title": "Central limit theorem"
            }
          ]
        },
        {
          "label": "Reference",
          "pages": [
            {
              "id": "formula-sheet",
              "title": "Formula sheet",
              "num": "∑"
            }
          ]
        }
      ]
    },
    {
      "id": "scientific-programming",
      "path": "courses/scientific-programming/",
      "title": "Scientific & Engineering Programming",
      "short": "MATLAB",
      "kicker": "MATLAB · Lab 2",
      "desc": "MATLAB Lab 2 step by step: files and the workspace, matrices, logical indexing, loops, plots and the rank–nullity theorem, each with a self-test, plus a searchable command reference.",
      "footer": "Expected values were computed independently with an equivalent NumPy calculation. Display layout follows the Live Editor and can differ slightly between MATLAB versions.",
      "groups": [
        {
          "label": "",
          "pages": [
            {
              "id": "index",
              "title": "Overview"
            }
          ]
        },
        {
          "label": "Lab 2",
          "pages": [
            {
              "id": "lab-2",
              "title": "Lab 2 guide"
            },
            {
              "id": "reference",
              "title": "Command reference"
            }
          ]
        }
      ]
    },
    {
      "id": "electronic-components",
      "path": "courses/electronic-components/",
      "title": "Electronic Components",
      "short": "Electronic Components",
      "kicker": "Exercises 1–7 · C02 · C03",
      "desc": "An interactive workbook: dividers, thermistors, Thévenin, comparators, op-amps, RC timing, supplies and diodes, with sliders, live graphs and worked answers.",
      "footer": "Exercises 1–7, class C02 (comparators, op-amps, capacitors) and C03 (transformers, diodes).",
      "groups": [
        {
          "label": "",
          "pages": [
            {
              "id": "index",
              "title": "Overview"
            }
          ]
        },
        {
          "label": "Topics",
          "pages": [
            {
              "id": "dividers",
              "title": "Voltage dividers"
            },
            {
              "id": "thermistors",
              "title": "Thermistors"
            },
            {
              "id": "thevenin",
              "title": "Thévenin & sources"
            },
            {
              "id": "comparators",
              "title": "Comparators"
            },
            {
              "id": "op-amps",
              "title": "Op-amps"
            },
            {
              "id": "rc-timing",
              "title": "RC timing"
            },
            {
              "id": "power-supplies",
              "title": "Transformers & rectifiers"
            },
            {
              "id": "diodes",
              "title": "Diodes"
            }
          ]
        },
        {
          "label": "At the bench",
          "pages": [
            {
              "id": "typical",
              "title": "Typical in work",
              "num": "★"
            }
          ]
        }
      ]
    },
    {
      "id": "electronic-technology",
      "path": "courses/electronic-technology/",
      "title": "Electronic Technology",
      "short": "Electronic Technology",
      "kicker": "Midterm · Lectures 1–5",
      "desc": "Midterm revision: all 23 sample questions answered, with a quiz, flashcards, a searchable database, a resistor colour-code trainer and a timed mock test.",
      "footer": "Built from lectures 1–5 and the sample question list. Progress is saved in this browser only.",
      "groups": [
        {
          "label": "",
          "pages": [
            {
              "id": "index",
              "title": "Overview"
            }
          ]
        },
        {
          "label": "Revise",
          "pages": [
            {
              "id": "questions",
              "title": "Sample questions"
            },
            {
              "id": "quiz",
              "title": "Quiz"
            },
            {
              "id": "flashcards",
              "title": "Flashcards"
            },
            {
              "id": "database",
              "title": "Database"
            }
          ]
        },
        {
          "label": "Practise",
          "pages": [
            {
              "id": "colour-code",
              "title": "Colour code"
            },
            {
              "id": "mock-test",
              "title": "Mock test"
            }
          ]
        }
      ]
    },
    {
      "id": "electronics-2",
      "path": "courses/electronics-2/",
      "title": "Electronics 2",
      "short": "Electronics 2",
      "kicker": "Syllabus 1–5",
      "desc": "Formula pages from the syllabus: Laplace (operator) analysis, Fourier series, periodic excitation, two-ports and logic circuits, with complex numbers, graphs and interactive tools.",
      "footer": "Built from the Electronics 2 syllabus. Formulas use the sign and current conventions stated on each page.",
      "groups": [
        {
          "label": "",
          "pages": [
            {
              "id": "index",
              "title": "Overview"
            }
          ]
        },
        {
          "label": "Toolbox",
          "pages": [
            {
              "id": "complex-numbers",
              "title": "Complex numbers & phasors"
            }
          ]
        },
        {
          "label": "Syllabus",
          "pages": [
            {
              "id": "laplace",
              "title": "Laplace transform"
            },
            {
              "id": "fourier",
              "title": "Fourier series"
            },
            {
              "id": "periodic-excitation",
              "title": "Periodic excitation"
            },
            {
              "id": "two-ports",
              "title": "Two-ports"
            },
            {
              "id": "logic",
              "title": "Logic circuits"
            }
          ]
        },
        {
          "label": "Reference",
          "pages": [
            {
              "id": "formula-sheet",
              "title": "Formula sheet",
              "num": "∑"
            }
          ]
        }
      ]
    }
  ]
};
