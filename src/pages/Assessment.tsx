import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { TOTAL_LESSONS, useLessonProgress } from '@/hooks/useLessonProgress'
import { saveLessonProgress } from '@/lib/progress'
import FlowerOne from '@/tile_images/flower-1.jpg'
import OneDot from '@/tile_images/1-dot.jpg'
import EightDot from '@/tile_images/8-dot.jpg'
import ThreeCrak from '@/tile_images/3-crak.jpg'
import NineCrak from '@/tile_images/9-crak.jpg'
import GreenDragon from '@/tile_images/green.jpg'
import RedDragon from '@/tile_images/red.jpg'
import Soap from '@/tile_images/soap.jpg'
import EastWind from '@/tile_images/east.jpg'
import SouthWind from '@/tile_images/south.jpg'
import SevenBam from '@/tile_images/7-bam.jpg'
import BirdBam from '@/tile_images/1-bam.jpg'
import Q3Line from '@/assessment_images/q3Line.png'
import Q8OptionA from '@/assessment_images/q8OptionA.png'
import Q8OptionB from '@/assessment_images/q8OptionB.png'
import Q8OptionC from '@/assessment_images/q8OptionC.png'
import Q8OptionD from '@/assessment_images/q8OptionD.png'
import Q9Line from '@/assessment_images/q9Line.png'
import Q9OptionA from '@/assessment_images/q9OptionA.png'
import Q9OptionB from '@/assessment_images/q9OptionB.png'
import Q9OptionC from '@/assessment_images/q9OptionC.png'
import Q9OptionD from '@/assessment_images/q9OptionD.png'
import Q10Line from '@/assessment_images/q10Line.png'
import Q10OptionA from '@/assessment_images/q10OptionA.png'
import Q10OptionB from '@/assessment_images/q10OptionB.png'
import Q10OptionC from '@/assessment_images/q10OptionC.png'
import Q10OptionD from '@/assessment_images/q10OptionD.png'
type AnswerOption = {
    id: string
    /** Text answer. Provide this, `image`, or both. */
    text?: string
    /** Tile image answer (import the image and pass it here). */
    image?: string
}

type QuizQuestion = {
    id: string
    prompt: string
    /** Optional image shown with the question. */
    image?: string
    /** Exactly 4 options. */
    options: [AnswerOption, AnswerOption, AnswerOption, AnswerOption]
    /** The `id` of the correct option. */
    correctOptionId: string
}

const blankOptions = (): QuizQuestion['options'] => [
    { id: 'a' },
    { id: 'b' },
    { id: 'c' },
    { id: 'd' },
]

// TODO: Fill in the 10 questions. Example:
// {
//   id: 'q1',
//   prompt: 'Which of these is a Dragon tile?',
//   image: someImportedImage,            // optional
//   options: [
//     { id: 'a', image: RedDragon },     // tile image answer
//     { id: 'b', text: 'North Wind' },   // text answer
//     { id: 'c', image: OneBam },
//     { id: 'd', image: Joker },
//   ],
//   correctOptionId: 'a',
// },
const questions: QuizQuestion[] = [
    {
        id: 'q1',
        prompt: 'Which dragon goes with the Dots?',
        options: [
            { id: 'a', image: Soap},
            { id: 'b', image: RedDragon},
            { id: 'c', image: GreenDragon},
            { id: 'd', image: BirdBam},
        ],
        correctOptionId: 'a'
    },
    {
        id: 'q2',
        prompt: 'Which of these tiles is a Number tile?',
        options: [
            { id: 'a', image: FlowerOne},
            { id: 'b', image: SouthWind},
            { id: 'c', image: SevenBam},
            { id: 'd', image: GreenDragon},
        ],
        correctOptionId: 'c'
    },
    {
        id: 'q3',
        prompt: 'How many suits must be used in this line from the 2026 NMJL Card?',
        image: Q3Line,
        options: [
            { id: 'a', text: '0'},
            { id: 'b', text: '1'},
            { id: 'c', text: '2'},
            { id: 'd', text: '3'},
        ],
        correctOptionId: 'd'
    },
    {
        id: 'q4',
        prompt: 'Which of these tiles is a Wind?',
        options: [
            { id: 'a', image: RedDragon},
            { id: 'b', image: ThreeCrak},
            { id: 'c', image: EastWind},
            { id: 'd', image: EightDot},
        ],
        correctOptionId: 'c'
    },
    {
        id: 'q5',
        prompt: 'Which suit is this tile?',
        image: OneDot,
        options: [
            { id: 'a', text: 'Bam'},
            { id: 'b', text: 'Dot'},
            { id: 'c', text: 'Crak'},
            { id: 'd', text: 'Flower'},
        ],
        correctOptionId: 'b'
    },
    {
        id: 'q6',
        prompt: 'Which tile is this?',
        image: NineCrak,
        options: [
            { id: 'a', text: '9 Bam'},
            { id: 'b', text: 'South Wind'},
            { id: 'c', text: '9 Dot'},
            { id: 'd', text: '9 Crak'},
        ],
        correctOptionId: 'd'
    },
    {
        id: 'q7',
        prompt: 'How many tiles are in a kong?',
        options: [
            { id: 'a', text: '1'},
            { id: 'b', text: '2'},
            { id: 'c', text: '3'},
            { id: 'd', text: '4'},
        ],
        correctOptionId: 'd'
    },
    {
        id: 'q8',
        prompt: 'Which of these melds can use a joker to replace a tile?',
        options: [
            { id: 'a', image: Q8OptionA},
            { id: 'b', image: Q8OptionB},
            { id: 'c', image: Q8OptionC},
            { id: 'd', image: Q8OptionD},
        ],
        correctOptionId: 'a'
    },
    {
        id: 'q9',
        prompt: 'Which of these is a proper representation of this line from the 2026 NMJL Card?',
        image: Q9Line,
        options: [
            { id: 'a', image: Q9OptionA},
            { id: 'b', image: Q9OptionB},
            { id: 'c', image: Q9OptionC},
            { id: 'd', image: Q9OptionD},
        ],
        correctOptionId: 'b'
    },
    {
        id: 'q10',
        prompt: 'Which of these is a proper representation of this line from the 2026 NMJL Card?',
        image: Q10Line,
        options: [
            { id: 'a', image: Q10OptionA},
            { id: 'b', image: Q10OptionB},
            { id: 'c', image: Q10OptionC},
            { id: 'd', image: Q10OptionD},
        ],
        correctOptionId: 'd'
    },

]

export default function Assessment() {
    const { user } = useAuth()
    const { completed, loading } = useLessonProgress()
    const [currentIndex, setCurrentIndex] = useState(0)
    const [answers, setAnswers] = useState<Record<string, string>>({})
    const [submitted, setSubmitted] = useState(false)

    if (loading) {
        return (
            <p role="status" className="text-center text-muted">
                Loading&hellip;
            </p>
        )
    }

    const allLessonsComplete = Array.from({ length: TOTAL_LESSONS }, (_, i) => String(i + 1)).every((id) =>
        completed.has(id),
    )

    if (!allLessonsComplete) {
        return (
            <section className="flex flex-col gap-4">
                <h1 className="text-3xl font-semibold">Final Assessment</h1>
                <p className="text-muted">🔒 Complete all 5 lessons to unlock the final assessment.</p>
                <Link to="/lessons" className="text-primary underline">
                    Back to lessons
                </Link>
            </section>
        )
    }

    const question = questions[currentIndex]
    const stackAnswerTiles = question.id === 'q9' || question.id === 'q10'
    const isLast = currentIndex === questions.length - 1
    const answeredAll = questions.every((q) => answers[q.id])
    const score = questions.filter((q) => answers[q.id] === q.correctOptionId).length

    function handleSubmit() {
        setSubmitted(true)
        if (user) {
            saveLessonProgress(user.uid, 'assessment', {
                completed: true,
                score,
                total: questions.length,
            }).catch((error) => console.error('Failed to save assessment', error))
        }
    }

    if (submitted) {
        return (
            <section className="flex flex-col gap-4">
                <h1 className="text-3xl font-semibold">Final Assessment</h1>
                <p className="text-lg">
                    You scored {score} / {questions.length}. Revisit any of the lessons to continue practicing, and good luck on your Mahjong journey. 
                </p>
                <Link to="/lessons" className="text-primary underline">
                    Back to lessons
                </Link>
            </section>
        )
    }

    return (
        <section className="flex flex-col gap-6">
            <header>
                <h1 className="text-3xl font-semibold">Final Assessment</h1>
                <p className="mt-1 text-sm font-medium text-muted">
                    Question {currentIndex + 1} / {questions.length}
                </p>
            </header>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                <p className="text-lg font-medium text-foreground">{question.prompt}</p>
                {question.image && (
                    <img
                        src={question.image}
                        alt=""
                        className="mt-4 max-h-64 rounded-md border border-border bg-background object-contain p-2"
                    />
                )}

                <div className={`mt-6 grid gap-4 ${stackAnswerTiles ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-4'}`}>
                    {question.options.map((option) => {
                        const selected = answers[question.id] === option.id
                        return (
                            <button
                                key={option.id}
                                type="button"
                                onClick={() => setAnswers((previous) => ({ ...previous, [question.id]: option.id }))}
                                aria-pressed={selected}
                                className={`flex ${stackAnswerTiles ? 'min-h-[180px]' : 'min-h-[120px]'} flex-col items-center justify-center gap-2 rounded-xl border-2 p-3 text-center transition-colors ${selected ? 'border-primary bg-primary/10' : 'border-border bg-background hover:border-primary/40'
                                    }`}
                            >
                                {option.image && (
                                    <img
                                        src={option.image}
                                        alt={option.text ?? 'Answer tile'}
                                        className={stackAnswerTiles ? 'max-h-40 w-full object-contain' : 'object-contain'}
                                    />
                                )}
                                {option.text && <span className="text-sm font-medium text-foreground">{option.text}</span>}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="flex items-center justify-between">
                <button
                    type="button"
                    onClick={() => setCurrentIndex((previous) => previous - 1)}
                    disabled={currentIndex === 0}
                    className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium disabled:opacity-50"
                >
                    ← Previous
                </button>
                {isLast ? (
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!answeredAll}
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                    >
                        Submit
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => setCurrentIndex((previous) => previous + 1)}
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                        Next →
                    </button>
                )}
            </div>
        </section>
    )
}
