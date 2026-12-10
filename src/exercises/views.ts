import type { Ex } from '../types'
import { Build, Choose, Fill, Listen, Match, NewWord, Pick, Read, Reply, Speak, Tip, type ExProps } from './Exercises'

/** The component that shows each kind of exercise: shared by lessons and practice tests. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const VIEWS: Record<Ex['k'], React.ComponentType<ExProps<any>>> = {
  new: NewWord, tip: Tip, choose: Choose, pick: Pick, build: Build, listen: Listen, speak: Speak, match: Match, fill: Fill, read: Read, reply: Reply,
}
