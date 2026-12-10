import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMarkLessonComplete } from '@/hooks/useLessonProgress'
import LessonLayout from '@/pages/lessons/LessonLayout'
import FlowerOne from '@/tile_images/flower-1.jpg'
import FlowerTwo from '@/tile_images/flower-2.jpg'
import FlowerThree from '@/tile_images/flower-3.png'
import FlowerFour from '@/tile_images/flower-4.png'
import OneDot from '@/tile_images/1-dot.jpg'
import TwoDot from '@/tile_images/2-dot.jpg'
import ThreeDot from '@/tile_images/3-dot.jpg'
import FourDot from '@/tile_images/4-dot.jpg'
import FiveDot from '@/tile_images/5-dot.jpg'
import SixDot from '@/tile_images/6-dot.jpg'
import SevenDot from '@/tile_images/7-dot.jpg'
import EightDot from '@/tile_images/8-dot.jpg'
import NineDot from '@/tile_images/9-dot.jpg'
import ThreeCrak from '@/tile_images/3-crak.jpg'
import FourCrak from '@/tile_images/4-crak.jpg'
import FiveCrak from '@/tile_images/5-crak.jpg'
import SixCrak from '@/tile_images/6-crak.jpg'
import SevenCrak from '@/tile_images/7-crak.jpg'
import EightCrak from '@/tile_images/8-crak.jpg'
import NineCrak from '@/tile_images/9-crak.jpg'
import TwoBam from '@/tile_images/2-bam.jpg'
import EightBam from '@/tile_images/8-bam.jpg'
import NineBam from '@/tile_images/9-bam.jpg'
import TwoCrak from '@/tile_images/2-crak.jpg'
import GreenDragon from '@/tile_images/green.jpg'
import RedDragon from '@/tile_images/red.jpg'
import Soap from '@/tile_images/soap.jpg'
import OneBam from '@/tile_images/1-bam.jpg'
import ThreeBam from '@/tile_images/3-bam.jpg'
import FourBam from '@/tile_images/4-bam.jpg'
import NorthWind from '@/tile_images/north.jpg'
import EastWind from '@/tile_images/east.jpg'
import WestWind from '@/tile_images/west.jpg'
import SouthWind from '@/tile_images/south.jpg'
import Joker from '@/tile_images/joker.jpg'
import OneCrak from '@/tile_images/1-crak.jpg'
import SixBam from '@/tile_images/6-bam.jpg'
import FiveBam from '@/tile_images/5-bam.jpg'
import SevenBam from '@/tile_images/7-bam.jpg'
import BirdBam from '@/tile_images/1-bam.jpg'

/**
 * Represents a collection of lesson groups for a Mahjong teaching application.
 * Each lesson group contains a title and associated content.
 *
 * @constant lessonGroups
 * @type {Array<{ title: string, text: React.ReactNode }>}
 * @property {string} title - The title of the lesson group.
 * @property {React.ReactNode} text - The content of the lesson, which can include
 *   JSX elements for rich formatting and interactivity.
 *
 * @example
 * const lessonGroups = [
 *   {
 *     title: 'Composing a Hand',
 *     text: (
 *       <>
 *         This lesson teaches you how to compose a hand from 14 tiles...
 *       </>
 *     ),
 *   },
 *   {
 *     title: 'Group 2',
 *     text: 'Add your lesson content here.',
 *   },
 *   {
 *     title: 'Group 3',
 *     text: 'Add your lesson content here.',
 *   },
 * ];
 */
const lessonGroups = [
	{
		title: 'Composing a Hand',
		text: (
			<>
				This lesson teaches you how to compose a hand from 14 tiles. After
				completing the content from this lesson, you will have 3 interactive
				activities to practice making a winning mahjong hand from what you have
				learned! Let&apos;s first focus on a simple line. If you have a 2026
				Mahjong card at home, you can follow along. It&apos;s the second line in
				the Consecutive Run section.
        <br />
        <br />
				<span className="text-lg font-bold text-[#1e3779]">FFF 1111 234 5555</span>
				<br />
				<br />
				Let&apos;s break this line down. <span className="text-lg font-bold text-[#1e3779]">FFF</span> The first meld is a <strong>pung</strong> of <strong>flower</strong> tiles.
				That's 3 flowers in a row.
				<br />
				<br />
				Then we have a <strong>kong</strong> of <strong>number</strong> tiles. Since this is a consecutive run, the
				Mahjong card indicates that any 5 consecutive numbers can compose this
				hand. The card shows <span className="text-lg font-bold text-[#1e3779]">1111 234 55555</span> as an example, but we could use <span className="text-lg font-bold text-[#1e3779]">2222 345 6666</span>, or any combination up to <span className="text-lg font-bold text-[#1e3779]">5555 678 9999</span>. So that Kong of 1s could be 1, 2, 3, 4, or 5.
				<br />
				<br />
				Then, we have a run of 3. If we start with <span className="text-lg font-bold text-[#1e3779]">1111</span>, then this must be <span className="text-lg font-bold text-[#1e3779]">234</span>,
				but for any consecutive numbers, it should just be the next 3 numbers
				following the kong.
				<br />
				<br />
				Finally we have another kong. Because we have 3 suits and 5 possible
				starting numbers, there are 15 total ways to make this line! Click &apos;Show
				Example&apos; to see some possible winning hands.
			</>
		),
	},
	{
		title: '2468 Hands',
		text: (
			<>
				That line was all tiles in the same suit. Let&apos;s try a more complicated hand this time, so you can see how the different colors on the card indicate the suits.
				<br />
				<br />
				From the 2468 section, find this line:
				<br />
				<br />
				<span className="text-lg font-bold text-[#74c476]">2222 DDD</span><span className="text-lg font-bold text-[#de0a26]"> 8888 DDD</span>
				<br />
				<br />
				For this line, the 2s and first 3 dragons must all be of one suit, and the 8s and last 3 dragons must be of a different suit. Click to see examples of this hand.
			</>
		),
	},
	{
		title: 'Winds and Dragons',
		text: (
			<>
				For our final example line, we will incorporate winds, singles, pairs, and jokers.
				<br />
				<br />
				From the Winds - Dragons section, find this line:
				<br />
				<br />
				<span className="text-lg font-bold text-[#1e3779]">1 N 2 EE 3 WWW 4 SSSS</span>
				<br />
				<br />
				For this line, the 1, 2, 3, and 4 must be of the same suit. As a reminder, you can never use a joker in a pair or on its own. So in this hand, you can only use a joker in the pung of Wests or the kong of Souths. Click to see examples of this hand.
			</>
		),
	},
] as const

const exampleOne = [
	FlowerOne,
	FlowerTwo,
	FlowerThree,
	OneDot,
	OneDot,
	OneDot,
	OneDot,
	TwoDot,
	ThreeDot,
	FourDot,
	FiveDot,
	FiveDot,
	FiveDot,
	FiveDot,
]

const exampleTwo = [
	FlowerOne,
	FlowerTwo,
	FlowerThree,
	ThreeCrak,
	ThreeCrak,
	ThreeCrak,
	ThreeCrak,
	FourCrak,
	FiveCrak,
	SixCrak,
	SevenCrak,
	SevenCrak,
	SevenCrak,
	SevenCrak,
]

const exampleThree = [
	TwoBam,
	TwoBam,
	TwoBam,
	TwoBam,
	GreenDragon,
	GreenDragon,
	GreenDragon,
	EightDot,
	EightDot,
	EightDot,
	EightDot,
	Soap,
	Soap,
	Soap,
]

const exampleFour = [
	TwoCrak,
	TwoCrak,
	TwoCrak,
	TwoCrak,
	RedDragon,
	RedDragon,
	RedDragon,
	EightBam,
	EightBam,
	EightBam,
	EightBam,
	GreenDragon,
	GreenDragon,
	GreenDragon,
]

const exampleFive = [
	OneBam,
	NorthWind,
	TwoBam,
	EastWind,
	EastWind,
	ThreeBam,
	WestWind,
	WestWind,
	Joker,
	FourBam,
	SouthWind,
	SouthWind,
	SouthWind,
	SouthWind,
]

const exampleSix = [
	OneDot,
	NorthWind,
	TwoDot,
	EastWind,
	EastWind,
	ThreeDot,
	WestWind,
	WestWind,
	WestWind,
	FourDot,
	SouthWind,
	Joker,
	Joker,
	SouthWind,
]

type HandTile = {
	id: string
	name: string
	group:
		| 'flower'
		| '1-crak'
		| '2-crak'
		| '3-crak'
		| 'red'
		| 'joker'
		| 'green'
		| 'number'
		| 'soap'
		| 'north'
		| 'east'
		| 'west'
		| 'south'
	image: string
	suit?: 'bam' | 'crak' | 'dot'
	value?: number
}

const challengeOneTiles: HandTile[] = [
	{ id: 'flower-1', name: 'Flower 1', group: 'flower', image: FlowerOne },
	{ id: 'flower-2', name: 'Flower 2', group: 'flower', image: FlowerTwo },
	{ id: 'flower-3', name: 'Flower 3', group: 'flower', image: FlowerThree },
	{ id: '1-crak-1', name: '1 Crak', group: '1-crak', image: OneCrak },
	{ id: '1-crak-2', name: '1 Crak', group: '1-crak', image: OneCrak },
	{ id: '2-crak-1', name: '2 Crak', group: '2-crak', image: TwoCrak },
	{ id: '2-crak-2', name: '2 Crak', group: '2-crak', image: TwoCrak },
	{ id: '3-crak-1', name: '3 Crak', group: '3-crak', image: ThreeCrak },
	{ id: '3-crak-2', name: '3 Crak', group: '3-crak', image: ThreeCrak },
	{ id: '3-crak-3', name: '3 Crak', group: '3-crak', image: ThreeCrak },
	{ id: 'red-1', name: 'Red Dragon', group: 'red', image: RedDragon },
	{ id: 'red-2', name: 'Red Dragon', group: 'red', image: RedDragon },
	{ id: 'red-3', name: 'Red Dragon', group: 'red', image: RedDragon },
	{ id: 'joker', name: 'Joker', group: 'joker', image: Joker },
]

const challengeTwoTiles: HandTile[] = [
	{ id: 'flower-1', name: 'Flower', group: 'flower', image: FlowerOne },
	{ id: 'flower-2', name: 'Flower', group: 'flower', image: FlowerTwo },
	{ id: 'flower-3', name: 'Flower', group: 'flower', image: FlowerThree },
	{ id: 'flower-4', name: 'Flower', group: 'flower', image: FlowerFour },
	{ id: 'flower-5', name: 'Flower', group: 'flower', image: FlowerOne },
	{ id: 'flower-6', name: 'Flower', group: 'flower', image: FlowerTwo },
	{ id: 'flower-7', name: 'Flower', group: 'flower', image: FlowerThree },
	{ id: 'flower-8', name: 'Flower', group: 'flower', image: FlowerFour },
	...Array.from({ length: 8 }, (_, index) => ({
		id: `joker-${index + 1}`, name: 'Joker', group: 'joker' as const, image: Joker,
	})),
	...(['bam', 'crak', 'dot'] as const).flatMap((suit) => {
		const images: Record<number, string> = suit === 'bam'
			? { 1: OneBam, 2: TwoBam, 3: ThreeBam, 4: FourBam, 5: FiveBam, 6: SixBam, 7: SevenBam, 8: EightBam, 9: NineBam }
			: suit === 'crak'
				? { 1: OneCrak, 2: TwoCrak, 3: ThreeCrak, 4: FourCrak, 5: FiveCrak, 6: SixCrak, 7: SevenCrak, 8: EightCrak, 9: NineCrak }
				: { 1: OneDot, 2: TwoDot, 3: ThreeDot, 4: FourDot, 5: FiveDot, 6: SixDot, 7: SevenDot, 8: EightDot, 9: NineDot }
		return Array.from({ length: 9 }, (_, valueIndex) => {
			const value = valueIndex + 1
			return Array.from({ length: 4 }, (_, copyIndex) => ({
				id: `${value}-${suit}-${copyIndex + 1}`,
				name: `${value} ${suit[0].toUpperCase()}${suit.slice(1)}`,
				group: 'number' as const,
				image: images[value],
				suit,
				value,
			}))
		}).flat()
	}).flat(),
	...(['green', 'red', 'soap'] as const).flatMap((dragon) =>
		Array.from({ length: 4 }, (_, index) => ({
			id: `${dragon}-${index + 1}`,
			name: dragon === 'green' ? 'Green Dragon' : dragon === 'red' ? 'Red Dragon' : 'Soap',
			group: dragon === 'green' ? 'green' as HandTile['group'] : dragon === 'red' ? 'red' as HandTile['group'] : 'soap' as HandTile['group'],
			image: dragon === 'green' ? GreenDragon : dragon === 'red' ? RedDragon : Soap,
		}))
	),
	...(['north', 'east', 'west', 'south'] as const).flatMap((wind) =>
		Array.from({ length: 4 }, (_, index) => ({
			id: `${wind}-${index + 1}`,
			name: `${wind[0].toUpperCase()}${wind.slice(1)}`,
			group: wind as HandTile['group'],
			image: wind === 'north' ? NorthWind : wind === 'east' ? EastWind : wind === 'west' ? WestWind : SouthWind,
		}))
	),
]

const challengeThreeInitialTray: HandTile[] = [
	{ id: 'ct3-flower-1', name: 'Flower 1', group: 'flower', image: FlowerOne },
	{ id: 'ct3-flower-2', name: 'Flower 2', group: 'flower', image: FlowerTwo },
	{ id: 'ct3-2-dot', name: '2 Dot', group: 'number', image: TwoDot, suit: 'dot', value: 2 },
	{ id: 'ct3-7-dot', name: '7 Dot', group: 'number', image: SevenDot, suit: 'dot', value: 7 },
	{ id: 'ct3-3-crak', name: '3 Crak', group: 'number', image: ThreeCrak, suit: 'crak', value: 3 },
	{ id: 'ct3-6-crak', name: '6 Crak', group: 'number', image: SixCrak, suit: 'crak', value: 6 },
	{ id: 'ct3-9-crak-1', name: '9 Crak', group: 'number', image: NineCrak, suit: 'crak', value: 9 },
	{ id: 'ct3-9-crak-2', name: '9 Crak', group: 'number', image: NineCrak, suit: 'crak', value: 9 },
	{ id: 'ct3-bird-bam', name: 'Bird Bam', group: 'flower', image: BirdBam },
	{ id: 'ct3-red-1', name: 'Red Dragon', group: 'red', image: RedDragon },
	{ id: 'ct3-red-2', name: 'Red Dragon', group: 'red', image: RedDragon },
	{ id: 'ct3-soap-1', name: 'Soap', group: 'soap', image: Soap },
	{ id: 'ct3-soap-2', name: 'Soap', group: 'soap', image: Soap },
]

const challengeThreePickupTiles: HandTile[] = [
	{ id: 'ct3-pick-3-dot', name: '3 Dot', group: 'number', image: ThreeDot, suit: 'dot', value: 3 },
	{ id: 'ct3-pick-6-bam', name: '6 Bam', group: 'number', image: SixBam, suit: 'bam', value: 6 },
	{ id: 'ct3-pick-6-crak', name: '6 Crak', group: 'number', image: SixCrak, suit: 'crak', value: 6 },
	{ id: 'ct3-pick-8-bam', name: '8 Bam', group: 'number', image: EightBam, suit: 'bam', value: 8 },
	{ id: 'ct3-pick-red', name: 'Red Dragon', group: 'red', image: RedDragon },
	{ id: 'ct3-pick-soap', name: 'Soap', group: 'soap', image: Soap },
	{ id: 'ct3-pick-3-crak', name: '3 Crak', group: 'number', image: ThreeCrak, suit: 'crak', value: 3 },
	{ id: 'ct3-pick-joker', name: 'Joker', group: 'joker', image: Joker },
	{ id: 'ct3-pick-6-crak-final', name: '6 Crak', group: 'number', image: SixCrak, suit: 'crak', value: 6 },
]

function TileExample({ title, tiles }: { title: string; tiles: string[] }) {
	return (
		<div className="rounded-2xl border border-border bg-surface p-4">
			<p className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-primary">
				{title}
			</p>
			<div className="grid grid-cols-7 gap-2 sm:grid-cols-14">
				{tiles.map((src, index) => (
					<div
						key={`${title}-${index}`}
						className="flex min-h-20 items-center justify-center rounded-xl border border-border bg-background p-1"
					>
						<img
							src={src}
							alt={`Example tile ${index + 1}`}
							className="h-16 w-full rounded-md object-contain"
						/>
					</div>
				))}
			</div>
		</div>
	)
}

export default function LessonFive() {
	const navigate = useNavigate()
	const [currentGroupIndex, setCurrentGroupIndex] = useState(0)
	const [showExample, setShowExample] = useState(false)
	const [exampleViewed, setExampleViewed] = useState(false)
	const [showActivity, setShowActivity] = useState(false)
	const [challengeIndex, setChallengeIndex] = useState(0)
	const markLessonComplete = useMarkLessonComplete('5')
	const [draggedTileId, setDraggedTileId] = useState<string | null>(null)
	const [placedTiles, setPlacedTiles] = useState<(HandTile | null)[]>(() =>
		Array.from({ length: 14 }, () => null)
	)
	const [challengeOneTileTray] = useState<HandTile[]>(() => [...challengeOneTiles])
	const availableChallengeTiles = challengeOneTileTray.filter(
		(tile) => !placedTiles.some((placedTile) => placedTile?.id === tile.id)
	)
	const availableChallengeTileTypes = availableChallengeTiles.filter((tile, index, tiles) =>
		index === tiles.findIndex((item) => item.group === tile.group)
	)
	const allChallengeTilesPlaced = placedTiles.every((tile) => tile !== null)

	const [challengeTwoPlacedTiles, setChallengeTwoPlacedTiles] = useState<(HandTile | null)[]>(() =>
		Array.from({ length: 14 }, () => null)
	)
	const [challengeTwoTileTray] = useState<HandTile[]>(() => [...challengeTwoTiles])
	const availableChallengeTwoTiles = challengeTwoTileTray.filter(
		(tile) => !challengeTwoPlacedTiles.some((placedTile) => placedTile?.id === tile.id)
	)
	const availableChallengeTwoTileTypes = availableChallengeTwoTiles.filter((tile, index, tiles) => {
		if (tile.group === 'flower') return index === tiles.findIndex((item) => item.group === 'flower')
		if (tile.group === 'joker') return index === tiles.findIndex((item) => item.group === 'joker')
		if (tile.group === 'number') {
			return index === tiles.findIndex((item) => item.group === 'number' && item.suit === tile.suit && item.value === tile.value)
		}
		return index === tiles.findIndex((item) => item.group === tile.group)
	})
	const allChallengeTwoTilesPlaced = challengeTwoPlacedTiles.every((tile) => tile !== null)

	const [challengeThreeTray, setChallengeThreeTray] = useState<HandTile[]>(() => [...challengeThreeInitialTray])
	const [challengeThreePlaced, setChallengeThreePlaced] = useState<(HandTile | null)[]>(() =>
		Array.from({ length: 14 }, () => null)
	)
	const [challengeThreeDiscard, setChallengeThreeDiscard] = useState<HandTile[]>([])
	const [challengeThreePickupIndex, setChallengeThreePickupIndex] = useState(-1)
	const [challengeThreeLocked, setChallengeThreeLocked] = useState(false)
	const [challengeThreeChecked, setChallengeThreeChecked] = useState(false)
	const currentPickupTile = challengeThreePickupIndex === -1
		? { id: 'ct3-pick-start-soap', name: 'Soap', group: 'soap' as const, image: Soap }
		: challengeThreePickupIndex < challengeThreePickupTiles.length
			? challengeThreePickupTiles[challengeThreePickupIndex]
			: null

	const currentGroup = lessonGroups[currentGroupIndex]
	const isFirstGroup = currentGroupIndex === 0
	const isLastGroup = currentGroupIndex === lessonGroups.length - 1

	const [activityPopup, setActivityPopup] = useState<'success' | 'suits' | 'pair-joker' | 'wind-joker' | 'incorrect' | null>(null)

	function resetActivityState() {
		setPlacedTiles(Array.from({ length: 14 }, () => null))
		setChallengeTwoPlacedTiles(Array.from({ length: 14 }, () => null))
		setChallengeThreeTray([...challengeThreeInitialTray])
		setChallengeThreePlaced(Array.from({ length: 14 }, () => null))
		setChallengeThreeDiscard([])
		setChallengeThreePickupIndex(-1)
		setChallengeThreeLocked(false)
		setChallengeThreeChecked(false)
		setChallengeIndex(0)
	}

	function handlePrevious() {
		if (!isFirstGroup) {
			setCurrentGroupIndex((previous) => previous - 1)
			setShowExample(false)
			setExampleViewed(false)
		}
	}

	function handleNext() {
		if (!isLastGroup && exampleViewed) {
			setCurrentGroupIndex((previous) => previous + 1)
			setShowExample(false)
			setExampleViewed(false)
		}
	}

	function handleChallengeDragStart(tileId: string) {
		setDraggedTileId(tileId)
	}

	function handleChallengeDrop(slotIndex: number) {
		if (!draggedTileId) return
		const tile = availableChallengeTiles.find((item) => item.id === draggedTileId)
		if (!tile) return

		setPlacedTiles((previous) => {
			const next = [...previous]
			for (let index = 0; index < next.length; index += 1) {
				if (next[index]?.id === tile.id) next[index] = null
			}
			next[slotIndex] = tile
			return next
		})
		setDraggedTileId(null)
	}

	function handleChallengeDropToTray() {
		if (!draggedTileId) return
		setPlacedTiles((previous) =>
			previous.map((tile) => (tile?.id === draggedTileId ? null : tile))
		)
		setDraggedTileId(null)
	}

	function checkChallengeOne() {
		if (!allChallengeTilesPlaced) return

		const correct = placedTiles.every((tile, index) => {
			if (!tile) return false
			if (index < 3) return tile.group === 'flower'
			if (index < 5) return tile.group === '1-crak'
			if (index < 7) return tile.group === '2-crak'
			if (index < 10) return tile.group === '3-crak'
			return tile.group === 'red' || tile.group === 'joker'
		})

		setActivityPopup(correct ? 'success' : 'incorrect')
	}

	function handleChallengeTwoDragStart(tileId: string) {
		setDraggedTileId(tileId)
	}

	function handleChallengeTwoDrop(slotIndex: number) {
		if (!draggedTileId) return
		const tile = challengeTwoTileTray.find((item) => item.id === draggedTileId)
		if (!tile) return

		setChallengeTwoPlacedTiles((previous) => {
			const next = [...previous]
			for (let index = 0; index < next.length; index += 1) {
				if (next[index]?.id === tile.id) next[index] = null
			}
			next[slotIndex] = tile
			return next
		})
		setDraggedTileId(null)
	}

	function handleChallengeTwoDropToTray() {
		if (!draggedTileId) return
		setChallengeTwoPlacedTiles((previous) =>
			previous.map((tile) => (tile?.id === draggedTileId ? null : tile))
		)
		setDraggedTileId(null)
	}

	function checkChallengeTwo() {
		if (!allChallengeTwoTilesPlaced) return

		const pair = challengeTwoPlacedTiles.slice(0, 2)
		const pairCorrect = pair.every((tile) => tile?.group === 'number' && tile.value === 2)
		const pairSuit = pairCorrect ? pair[0]?.suit : undefined
		const pairSuitMatches = pairCorrect && pair[1]?.suit === pairSuit

		const soapsCorrect = challengeTwoPlacedTiles.slice(2, 4).every((tile) => tile?.group === 'soap')

		const twoTiles = challengeTwoPlacedTiles.slice(4, 7)
		const sixTiles = challengeTwoPlacedTiles.slice(7, 10)
		const twoSuitSet = new Set(twoTiles.filter((tile) => tile?.group !== 'joker').map((tile) => tile?.suit).filter(Boolean))
		const sixSuitSet = new Set(sixTiles.filter((tile) => tile?.group !== 'joker').map((tile) => tile?.suit).filter(Boolean))

		const twoTilesCorrect = twoTiles.every((tile) => tile?.group === 'joker' || (tile?.group === 'number' && tile.value === 2 && tile.suit !== pairSuit)) && twoSuitSet.size <= 1
		const sixTilesCorrect = sixTiles.every((tile) => tile?.group === 'joker' || (tile?.group === 'number' && tile.value === 6 && tile.suit !== pairSuit)) && sixSuitSet.size <= 1

		let suitMatches = true
		if (twoSuitSet.size === 1 && sixSuitSet.size === 1) {
			suitMatches = [...twoSuitSet][0] === [...sixSuitSet][0]
		}

		const windsCorrect = challengeTwoPlacedTiles[10]?.group === 'north'
			&& challengeTwoPlacedTiles[11]?.group === 'east'
			&& challengeTwoPlacedTiles[12]?.group === 'west'
			&& challengeTwoPlacedTiles[13]?.group === 'south'

		const jokerInPair = pair.some((tile) => tile?.group === 'joker')
		const jokerInWinds = challengeTwoPlacedTiles.slice(10, 14).some((tile) => tile?.group === 'joker')
		const suitMismatch = !pairSuitMatches || !twoTilesCorrect || !sixTilesCorrect || !suitMatches
		if (jokerInPair) {
			setActivityPopup('pair-joker')
		} else if (jokerInWinds) {
			setActivityPopup('wind-joker')
		} else if (suitMismatch) {
			setActivityPopup('suits')
		} else if (pairSuitMatches && soapsCorrect && twoTilesCorrect && sixTilesCorrect && suitMatches && windsCorrect) {
			setActivityPopup('success')
		} else {
			setActivityPopup('incorrect')
		}
	}

	function advanceChallengeThreePickup() {
		setChallengeThreePickupIndex((previous) => Math.min(previous + 1, challengeThreePickupTiles.length))
	}

	function handleChallengeThreePickupToTray() {
		if (challengeThreeLocked || !currentPickupTile) return
		if (challengeThreeTray.length >= 13) return
		setChallengeThreeTray((previous) => [...previous, currentPickupTile])
		advanceChallengeThreePickup()
	}

	function handleChallengeThreePickupToDiscard() {
		if (challengeThreeLocked || !currentPickupTile) return
		setChallengeThreeDiscard((previous) => [...previous, currentPickupTile])
		advanceChallengeThreePickup()
	}

	function handleChallengeThreeTrayToDiscard(tileId: string) {
		if (challengeThreeLocked) return
		const tile = challengeThreeTray.find((item) => item.id === tileId)
		if (!tile) return
		setChallengeThreeTray((previous) => previous.filter((item) => item.id !== tileId))
		setChallengeThreeDiscard((previous) => [...previous, tile])
	}

	function handleChallengeThreeDropToSlot(slotIndex: number) {
		if (!draggedTileId) return

		const tile = challengeThreeTray.find((item) => item.id === draggedTileId)
			?? challengeThreePlaced.find((item) => item?.id === draggedTileId)
			?? (currentPickupTile?.id === draggedTileId ? currentPickupTile : null)
		if (!tile) return

		setChallengeThreePlaced((previous) => {
			const next = [...previous]
			for (let index = 0; index < next.length; index += 1) {
				if (next[index]?.id === tile.id) next[index] = null
			}
			next[slotIndex] = tile
			return next
		})

		setChallengeThreeTray((previous) => previous.filter((item) => item.id !== tile.id))
		if (currentPickupTile?.id === tile.id) {
			advanceChallengeThreePickup()
		}
		setDraggedTileId(null)
	}

	function handleChallengeThreePlacedDragStart(tileId: string) {
		setDraggedTileId(tileId)
	}

	function checkChallengeThree() {
		if (!challengeThreeLocked && !challengeThreeChecked) {
			setChallengeThreeLocked(true)
			setActivityPopup(null)
			return
		}

		setChallengeThreeChecked(true)
		const firstThree = challengeThreePlaced.slice(0, 3)
		const threeCraks = challengeThreePlaced.slice(3, 5)
		const sixCraks = challengeThreePlaced.slice(5, 8)
		const nineCraks = challengeThreePlaced.slice(8, 10)
		const soaps = challengeThreePlaced.slice(10, 14)

		const firstThreeCorrect = firstThree.filter((tile) => tile?.group === 'flower').length === 2
			&& firstThree.filter((tile) => tile?.group === 'joker').length === 1
		const threeCraksCorrect = threeCraks.every((tile) => tile?.group === 'number' && tile.value === 3 && tile.suit === 'crak')
		const sixCraksCorrect = sixCraks.every((tile) => tile?.group === 'number' && tile.value === 6 && tile.suit === 'crak')
		const nineCraksCorrect = nineCraks.every((tile) => tile?.group === 'number' && tile.value === 9 && tile.suit === 'crak')
		const soapsCorrect = soaps.every((tile) => tile?.group === 'soap')
		const isCorrect = firstThreeCorrect && threeCraksCorrect && sixCraksCorrect && nineCraksCorrect && soapsCorrect

		if (isCorrect) {
			setChallengeThreeLocked(true)
			setActivityPopup('success')
		} else {
			setChallengeThreeLocked(false)
			setActivityPopup('incorrect')
		}
	}

	function handleChallengeThreeTrayReorder(targetTileId: string) {
		if (!draggedTileId || draggedTileId === targetTileId) return

		setChallengeThreeTray((previous) => {
			const draggedTile = previous.find((tile) => tile.id === draggedTileId)
			if (!draggedTile) return previous

			const remaining = previous.filter((tile) => tile.id !== draggedTileId)
			const targetIndex = remaining.findIndex((tile) => tile.id === targetTileId)
			if (targetIndex === -1) return previous

			const next = [...remaining]
			next.splice(targetIndex, 0, draggedTile)
			return next
		})
		setDraggedTileId(null)
	}

	if (showActivity) {
		return (
			<div className="space-y-6">
				<LessonLayout
					title="Lesson 5"
					subtitle="Activities"
					leftContent={
						<div className="space-y-4">
							<p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">
								Challenge {challengeIndex + 1}
							</p>
							{challengeIndex === 0 ? (
								<p className="text-base leading-7 text-foreground/90">
									Arrange the 14 tiles to match the line below.
								</p>
							) : challengeIndex === 1 ? (
								<p className="text-base leading-7 text-foreground/90">
									Using the tiles below, build a hand that matches this line.
								</p>
							) : (
								<p className="text-base leading-7 text-foreground/90">
									Let&apos;s build a hand with some of the mechanics of gameplay. You start with 13 tiles. Pick any tile that does not fit the displayed hand to discard by dragging it to the right, into the discard pile. Then, pick up a tile from the left and drop it into your tray if it is needed for this hand. Otherwise, drag it to the right to discard it, along with any other tiles in your tray that you do not need. Continue picking and discarding tiles until you can build the line displayed below. Once you have all of the tiles needed, click &apos;Mahjong!&apos; and put your tiles into the display area to check.
								</p>
							)}
						</div>
					}
				/>

				{challengeIndex === 0 ? (
					<div className="rounded-3xl border border-[#8F7466] bg-[#8F7466] p-6">
						<div className="mb-4 rounded-2xl border border-white/40 bg-white/10 p-4 text-center">
							<p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/80">Line</p>
							<p className="mt-2 text-xl font-bold text-[#1e3779]">FFF 11 22 333 DDDD</p>
						</div>

						<div className="mb-4 rounded-2xl border border-white/40 bg-white/5 p-4">
							<div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
								{placedTiles.map((tile, slotIndex) => (
									<div
										key={`slot-${slotIndex}`}
										onDragOver={(event) => event.preventDefault()}
										onDrop={() => handleChallengeDrop(slotIndex)}
										className="flex aspect-[3/4] min-w-0 items-center justify-center rounded-md border-2 border-dashed border-white/80 bg-white/5 p-1"
									>
										{tile && (
											<div
												draggable
												onDragStart={() => handleChallengeDragStart(tile.id)}
												className="flex h-full w-full items-center justify-center"
											>
												<img src={tile.image} alt={tile.name} className="h-full w-full object-contain" />
											</div>
										)}
									</div>
								))}
							</div>
							<div className="mt-4 flex justify-center">
								<button
									type="button"
									onClick={checkChallengeOne}
									disabled={!allChallengeTilesPlaced}
									className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
								>
									Check my line
								</button>
							</div>
						</div>

						<div
							onDragOver={(event) => event.preventDefault()}
							onDrop={handleChallengeDropToTray}
							className="min-h-44 rounded-2xl border border-white/40 bg-black/10 p-4"
						>
							<p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-white/80">Tiles</p>
							<div className="flex flex-wrap items-end justify-center gap-3">
								{availableChallengeTileTypes.map((tile) => (
									<div
										key={tile.id}
										draggable
										onDragStart={() => handleChallengeDragStart(tile.id)}
										className="relative h-28 w-20 cursor-grab rounded-xl border border-white/40 bg-white/10 p-1 shadow-[4px_-4px_0_-2px_rgba(255,255,255,0.18),7px_-7px_0_-4px_rgba(255,255,255,0.12)]"
									>
										<img src={tile.image} alt={tile.name} className="h-full w-full object-contain" />
										<span className="absolute -right-2 -top-2 flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-900 px-1 text-xs font-bold text-white">
											{availableChallengeTiles.filter((item) => item.group === tile.group).length}
										</span>
									</div>
								))}
							</div>
						</div>
					</div>
				) : challengeIndex === 1 ? (
					<div className="rounded-3xl border border-[#8F7466] bg-[#8F7466] p-6">
						<div className="mb-4 rounded-2xl border border-white/40 bg-white/10 p-4 text-center">
							<p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/80">Line</p>
							<p className="mt-2 text-xl font-bold">
								<span className="text-[#74c476]">22</span>{' '}
								<span className="text-[#1e3779]">00</span>{' '}
								<span className="text-[#de0a26]">222</span>{' '}
								<span className="text-[#de0a26]">666</span>{' '}
								<span className="text-[#1e3779]">NEWS</span>
							</p>
						</div>

						<div className="mb-4 rounded-2xl border border-white/40 bg-white/5 p-4">
							<div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
								{challengeTwoPlacedTiles.map((tile, slotIndex) => (
									<div
										key={`challenge-two-slot-${slotIndex}`}
										onDragOver={(event) => event.preventDefault()}
										onDrop={() => handleChallengeTwoDrop(slotIndex)}
										className="flex aspect-[3/4] min-w-0 items-center justify-center rounded-md border-2 border-dashed border-white/80 bg-white/5 p-1"
									>
										{tile && (
											<div draggable onDragStart={() => handleChallengeTwoDragStart(tile.id)} className="flex h-full w-full items-center justify-center">
												<img src={tile.image} alt={tile.name} className="h-full w-full object-contain" />
											</div>
										)}
									</div>
								))}
							</div>
							<div className="mt-4 flex justify-center">
								<button type="button" onClick={checkChallengeTwo} disabled={!allChallengeTwoTilesPlaced} className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
									Check my line
								</button>
							</div>
						</div>

						<div onDragOver={(event) => event.preventDefault()} onDrop={handleChallengeTwoDropToTray} className="min-h-44 rounded-2xl border border-white/40 bg-black/10 p-4">
							<p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-white/80">Tiles</p>
							<div className="flex flex-wrap items-end justify-center gap-3">
								{availableChallengeTwoTileTypes.map((tile) => (
									<div key={tile.id} draggable onDragStart={() => handleChallengeTwoDragStart(tile.id)} className="relative h-28 w-20 cursor-grab rounded-xl border border-white/40 bg-white/10 p-1 shadow-[4px_-4px_0_-2px_rgba(255,255,255,0.18),7px_-7px_0_-4px_rgba(255,255,255,0.12)]">
										<img src={tile.image} alt={tile.name} className="h-full w-full object-contain" />
										{availableChallengeTwoTiles.filter((item) =>
											item.group === tile.group &&
											(item.group !== 'number' || (item.suit === tile.suit && item.value === tile.value))
										).length > 1 && (
											<span className="absolute -right-2 -top-2 flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-900 px-1 text-xs font-bold text-white">
												{availableChallengeTwoTiles.filter((item) =>
													item.group === tile.group &&
													(item.group !== 'number' || (item.suit === tile.suit && item.value === tile.value))
												).length}
											</span>
										)}
									</div>
								))}
							</div>
						</div>
					</div>
				) : (
					<div className="rounded-3xl border border-[#8F7466] bg-[#8F7466] p-6">
						<div className="mb-4 rounded-2xl border border-white/40 bg-white/10 p-4 text-center">
							<p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/80">Line</p>
							<p className="mt-2 text-xl font-bold">
								<span className="text-[#1e3779]">FFF</span>{' '}
								<span className="text-[#74c476]">33 666 99</span>{' '}
								<span className="text-[#de0a26]">DDDD</span>
							</p>
						</div>

						<div className="mb-4 rounded-2xl border border-white/40 bg-white/5 p-4">
							<div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
								{challengeThreePlaced.map((tile, slotIndex) => (
									<div
										key={`challenge-three-slot-${slotIndex}`}
										onDragOver={(event) => {
											if (challengeThreeLocked || challengeThreeChecked) event.preventDefault()
										}}
										onDrop={() => {
											if (challengeThreeLocked || challengeThreeChecked) handleChallengeThreeDropToSlot(slotIndex)
										}}
										className="flex aspect-[3/4] min-w-0 items-center justify-center rounded-md border-2 border-dashed border-white/80 bg-white/5 p-1"
									>
										{tile && (
											<div
												draggable
												onDragStart={() => handleChallengeThreePlacedDragStart(tile.id)}
												className="flex h-full w-full items-center justify-center"
											>
												<img src={tile.image} alt={tile.name} className="h-full w-full object-contain" />
											</div>
										)}
									</div>
								))}
							</div>
							<div className="mt-4 flex justify-center">
								<button type="button" onClick={checkChallengeThree} className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-hover">
									{challengeThreeLocked || challengeThreeChecked ? 'Check my line' : 'Mahjong!'}
								</button>
							</div>
						</div>

						<div className="grid grid-cols-[1fr_6fr_1fr] gap-2">
							<div
								onDragOver={(event) => !challengeThreeLocked && event.preventDefault()}
								onDrop={handleChallengeThreePickupToDiscard}
								className="min-h-44 rounded-xl border border-white/40 bg-white/5 p-2"
							>
								<p className="mb-2 text-xs font-semibold uppercase text-white/80">Pickup</p>
								{currentPickupTile && (
									<div
										draggable
										onDragStart={() => setDraggedTileId(currentPickupTile.id)}
										onDoubleClick={handleChallengeThreePickupToTray}
										className="mx-auto h-28 w-20 rounded-xl border border-white/40 bg-white/10 p-1"
									>
										<img src={currentPickupTile.image} alt={currentPickupTile.name} className="h-full w-full object-contain" />
									</div>
								)}
							</div>

							<div
								onDragOver={(event) => !challengeThreeLocked && event.preventDefault()}
								onDrop={() => {
									if (challengeThreeLocked) return
									if (currentPickupTile && draggedTileId === currentPickupTile.id) handleChallengeThreePickupToTray()
								}}
								className="min-h-44 rounded-xl border border-white/40 bg-black/10 p-3"
							>
								<p className="mb-3 text-sm font-semibold uppercase text-white/80">Tray</p>
								<div className="flex flex-wrap justify-center gap-2">
									{challengeThreeTray.map((tile) => (
										<div
											key={tile.id}
											draggable={!challengeThreeLocked}
											onDragStart={() => setDraggedTileId(tile.id)}
											onDragOver={(event) => event.preventDefault()}
											onDrop={(event) => {
												event.preventDefault()
												if (!challengeThreeLocked) handleChallengeThreeTrayReorder(tile.id)
											}}
											className="h-24 w-16 cursor-grab rounded-xl border border-white/40 bg-white/10 p-1"
										>
											<img src={tile.image} alt={tile.name} className="h-full w-full object-contain" />
										</div>
									))}
								</div>
							</div>

							<div
								onDragOver={(event) => !challengeThreeLocked && event.preventDefault()}
								onDrop={(event) => {
									event.preventDefault()
									if (!challengeThreeLocked && draggedTileId) {
										if (draggedTileId === currentPickupTile?.id) {
											handleChallengeThreePickupToDiscard()
										} else {
											handleChallengeThreeTrayToDiscard(draggedTileId)
										}
									}
								}}
								className="min-h-44 rounded-xl border border-white/40 bg-white/5 p-2"
							>
								<p className="mb-2 text-xs font-semibold uppercase text-white/80">Discard</p>
								<div className="flex flex-col items-center gap-1">
									{challengeThreeDiscard.slice(-4).map((tile) => (
										<img key={tile.id} src={tile.image} alt={tile.name} className="h-14 w-12 object-contain" />
									))}
								</div>
							</div>
						</div>
					</div>
				)}

				{activityPopup && (
					<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
						<div className={`w-full max-w-md rounded-2xl border p-6 shadow-xl ${activityPopup === 'success' ? 'border-green-500 bg-green-700 text-white' : 'border-red-500 bg-red-700 text-white'}`}>
							<p className="text-base leading-7">
								{activityPopup === 'success' ? (
									challengeIndex === 2
										? 'Great job! You have made a valid Mahjong line!'
										: 'Great job! You have made a valid Mahjong line!'
								) : activityPopup === 'suits' ? (
									'Not quite. Remember that the colors of the letters indicate how many suits should be used and which tiles need to match suit. Check your tiles and try again.'
								) : activityPopup === 'pair-joker' ? (
									<>Remember, you can <strong>never</strong> use a joker by itself or in a pair. Try again.</>
								) : activityPopup === 'wind-joker' ? (
									'A joker can only be used in a meld of 3 or more like tiles. Never in a run or group of single tiles, such as NEWS. Try again.'
								) : (
									'Something seems out of place. Check the line and your tile arrangement again, making sure to match the line exactly.'
								)}
							</p>
							{activityPopup === 'success' && challengeIndex === 2 ? (
								<div className="mt-5 grid gap-3 sm:grid-cols-2">
									<button
										type="button"
										onClick={() => {
											setActivityPopup(null)
											setShowActivity(false)
											setCurrentGroupIndex(0)
											resetActivityState()
										}}
										className="rounded-md border border-white/60 bg-transparent px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
									>
										Review Lesson 5
									</button>
									<button
										type="button"
										onClick={() => {
											markLessonComplete()
											setActivityPopup(null)
											resetActivityState()
											navigate('/assessment')
										}}
										className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900"
									>
										Go to Assessment
									</button>
								</div>
							) : (
								<div className="mt-5 flex justify-end">
									<button
										type="button"
										onClick={() => {
											setActivityPopup(null)
											if (activityPopup === 'success') {
												if (challengeIndex === 2) {
													markLessonComplete()
													resetActivityState()
												} else {
													setPlacedTiles(Array.from({ length: 14 }, () => null))
													setChallengeTwoPlacedTiles(Array.from({ length: 14 }, () => null))
													setChallengeThreeTray([...challengeThreeInitialTray])
													setChallengeThreePlaced(Array.from({ length: 14 }, () => null))
													setChallengeThreeDiscard([])
													setChallengeThreePickupIndex(-1)
													setChallengeThreeLocked(false)
													setChallengeThreeChecked(false)
													setChallengeIndex((previous) => Math.min(previous + 1, 2))
												}
											}
										}}
										className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900"
									>
										{activityPopup === 'success'
											? challengeIndex === 2 ? 'Done' : 'Next challenge'
											: 'Try again'}
									</button>
								</div>
							)}
						</div>
					</div>
				)}

				<div className="flex items-center justify-between gap-3">
					<button
						type="button"
						onClick={() => {
							setActivityPopup(null)
							setShowActivity(false)
						}}
						className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-background"
					>
						<span aria-hidden="true">←</span>
						<span>Back to lesson content</span>
					</button>
				</div>
			</div>
		)
	}

	return (
		<LessonLayout
			title="Lesson 5"
			subtitle="Composing a Hand"
			leftContent={
				<div className="space-y-5">
					<div className="rounded-xl border border-border bg-background p-4">
						<p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">{currentGroup.title}</p>
						<div className="mt-3 text-base leading-7 text-foreground/90">{currentGroup.text}</div>
						<button
							type="button"
							onClick={() => {
								if (!showExample) setExampleViewed(true)
								setShowExample((visible) => !visible)
							}}
							className="mt-5 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
						>
							{showExample ? 'Hide Example' : 'Show Example'}
						</button>
					</div>

					{showExample && (
						<div className="space-y-4">
							{currentGroupIndex === 0 ? (
								<><TileExample title="Example 1" tiles={exampleOne} /><TileExample title="Example 2" tiles={exampleTwo} /></>
							) : currentGroupIndex === 1 ? (
								<><TileExample title="Example 1" tiles={exampleThree} /><TileExample title="Example 2" tiles={exampleFour} /></>
							) : (
								<><TileExample title="Example 1" tiles={exampleFive} /><TileExample title="Example 2" tiles={exampleSix} /></>
							)}
						</div>
					)}

					<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
						<div className="flex justify-start">
							{!isFirstGroup && (
								<button type="button" onClick={handlePrevious} className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:bg-background">
									<span aria-hidden="true">←</span><span>Previous</span>
								</button>
							)}
						</div>
						<div className="justify-self-center text-sm font-medium text-muted">{currentGroupIndex + 1} / {lessonGroups.length}</div>
						<div className="flex justify-end">
							{!isLastGroup ? (
								<button type="button" onClick={handleNext} disabled={!exampleViewed} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
									<span>Next</span><span aria-hidden="true">→</span>
								</button>
							) : (
								<button type="button" onClick={() => setShowActivity(true)} disabled={!exampleViewed} className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
									Start activities
								</button>
							)}
						</div>
					</div>
				</div>
			}
		/>
	)
}
