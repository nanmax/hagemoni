import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TagInput from './TagInput.vue'

describe('TagInput.vue', () => {
  it('renders input with correct placeholder', () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    expect(input.exists()).toBe(true)
    expect(input.attributes('placeholder')).toBe('Type a tag and press Enter')
  })

  it('adds a tag when pressing Enter', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    expect(wrapper.text()).toContain('vue')
  })

  it('clears input after tag is added', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    expect((input.element as HTMLInputElement).value).toBe('')
  })

  it('trims whitespace before adding tag', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue(' react ')
    await input.trigger('keydown.enter')

    expect(wrapper.text()).toContain('react')
    expect(wrapper.text()).not.toContain(' react ')
  })

  it('does not add empty tag', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('   ')
    await input.trigger('keydown.enter')

    const tags = wrapper.findAll('[role="listitem"]')

    expect(tags.length).toBe(0)
  })

  it('rejects duplicate tags case-sensitive', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    const tags = wrapper.findAll('[role="listitem"]')

    expect(tags.length).toBe(1)
  })

  it('treats Vue and vue as different tags', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('Vue')
    await input.trigger('keydown.enter')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    const tags = wrapper.findAll('[role="listitem"]')

    expect(tags.length).toBe(2)
  })

  it('renders remove button for each tag', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    await input.setValue('react')
    await input.trigger('keydown.enter')

    const buttons = wrapper.findAll('button')

    expect(buttons.length).toBe(2)
  })

  it('removes correct tag when remove button is clicked', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    await input.setValue('react')
    await input.trigger('keydown.enter')

    await input.setValue('angular')
    await input.trigger('keydown.enter')

    const buttons = wrapper.findAll('button')

    await buttons[1].trigger('click')

    expect(wrapper.text()).toContain('vue')
    expect(wrapper.text()).toContain('angular')
    expect(wrapper.text()).not.toContain('react')
  })

  it('renders tags as list and listitem', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    expect(wrapper.find('[role="list"]').exists()).toBe(true)
    expect(wrapper.find('[role="listitem"]').exists()).toBe(true)
  })

  it('remove button has descriptive aria-label', async () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    await input.setValue('vue')
    await input.trigger('keydown.enter')

    const button = wrapper.find('button')

    expect(button.attributes('aria-label')).toBe('Remove tag vue')
  })

  it('input has aria-label Add a tag', () => {
    const wrapper = mount(TagInput)

    const input = wrapper.find('input')

    expect(input.attributes('aria-label')).toBe('Add a tag')
  })
})