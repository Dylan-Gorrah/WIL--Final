import { C } from '../../theme'
import Badge from '../Badge'

export default function FlagBadge({ flag }) {
  if (flag === 'pass') return <Badge color={C.green} bg={C.greenBg} border={C.greenBd}>● Eligible</Badge>
  if (flag === 'fail') return <Badge color={C.red}   bg={C.redBg}   border={C.redBd}>● Ineligible</Badge>
  return <Badge color={C.muted} bg="#F8F8F8" border={C.border}>Pending</Badge>
}
