import { createRowControls } from './row-controls'

const row = (...names: string[]) => {
    const element = document.createElement('div')
    document.body.append(element)
    const buttons = names.map((name) => {
        const button = document.createElement('button')
        button.textContent = name
        element.append(button)
        return button
    })
    return { element, buttons }
}

describe('createRowControls', () => {
    afterEach(() => {
        document.body.innerHTML = ''
    })

    it("orders a row's controls by DOM position, not by registration", () => {
        const { buttons } = row('first', 'second')
        const controls = createRowControls()
        controls.register('r', buttons[1])
        controls.register('r', buttons[0])

        expect(controls.controlsOf('r').map((c) => c.element)).toEqual(buttons)
    })

    it('leaves disabled controls out', () => {
        const { buttons } = row('first', 'second')
        buttons[1].disabled = true
        const controls = createRowControls()
        buttons.forEach((button) => controls.register('r', button))

        expect(controls.controlsOf('r').map((c) => c.element)).toEqual([
            buttons[0],
        ])
    })

    it('enters the first control, moves next and previous, and leaves past the ends', () => {
        const { buttons } = row('first', 'second')
        const controls = createRowControls()
        buttons.forEach((button) => controls.register('r', button))

        expect(controls.enter('r')).toBe(true)
        expect(controls.getEntered()?.element).toBe(buttons[0])
        expect(controls.next()).toBe(true)
        expect(controls.getEntered()?.element).toBe(buttons[1])
        expect(controls.next()).toBe(false)
        expect(controls.getEntered()).toBeUndefined()

        expect(controls.enter('r')).toBe(true)
        expect(controls.previous()).toBe(false)
        expect(controls.getEntered()).toBeUndefined()
        expect(controls.next()).toBe(false)
    })

    it('enter is false on a row without controls', () => {
        const controls = createRowControls()

        expect(controls.enter('r')).toBe(false)
        expect(controls.getEntered()).toBeUndefined()
    })

    it('unregistering the entered control clears it and says so', () => {
        const { buttons } = row('first', 'second')
        const controls = createRowControls()
        const first = controls.register('r', buttons[0])
        const second = controls.register('r', buttons[1])
        controls.enter('r')

        expect(controls.unregister('r', second)).toBe(false)
        expect(controls.unregister('r', first)).toBe(true)
        expect(controls.getEntered()).toBeUndefined()
        expect(controls.controlsOf('r')).toEqual([])
    })

    it('isEntered is true for the entered id only', () => {
        const { buttons } = row('first', 'second')
        const controls = createRowControls()
        const first = controls.register('r', buttons[0])
        const second = controls.register('r', buttons[1])

        expect(controls.isEntered(first)).toBe(false)
        controls.enter('r')
        expect(controls.isEntered(first)).toBe(true)
        expect(controls.isEntered(second)).toBe(false)
        controls.leave()
        expect(controls.isEntered(first)).toBe(false)
    })
})

describe('createRowControls enterControl', () => {
    afterEach(() => {
        document.body.innerHTML = ''
    })

    it('enters a registered control, once', () => {
        const { buttons } = row('first', 'second')
        const controls = createRowControls()
        const first = controls.register('r', buttons[0])
        const second = controls.register('r', buttons[1])

        expect(controls.enterControl('r', second)).toBe(true)
        expect(controls.getEntered()?.element).toBe(buttons[1])
        expect(controls.enterControl('r', second)).toBe(false)
        expect(controls.enterControl('r', first)).toBe(true)
        expect(controls.enterControl('other', first)).toBe(false)
        expect(controls.enterControl('r', 99)).toBe(false)
        expect(controls.getEntered()?.element).toBe(buttons[0])
    })
})
