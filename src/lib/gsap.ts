import gsap from 'gsap'

import { useGSAP } from '@gsap/react'
import { Draggable } from 'gsap/Draggable'
import { Flip } from 'gsap/Flip'
import { Observer } from 'gsap/Observer'

gsap.registerPlugin(useGSAP, Draggable, Flip, Observer)

export { gsap, useGSAP, Draggable, Flip, Observer }
