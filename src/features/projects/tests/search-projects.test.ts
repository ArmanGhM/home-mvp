import { expect, it } from 'vitest'
import { projects } from '../../../shared/data/projects'
import { searchProjects } from '../projects-filters'

it('should return only projects whose title contains the search query', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], 'Sam')
  expect(res).toEqual([supermarket])
})

it('should return only projects whose summary contains the search query', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], 'bootcamp')
  expect(res).toEqual([supermarket])
})

it('should return all projects if the search query is empty or whitespace', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  expect(searchProjects([supermarket, shop], '')).toEqual([supermarket, shop])
  expect(searchProjects([supermarket, shop], '   ')).toEqual([supermarket, shop])
})

it('should be case-insensitive when searching', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  expect(searchProjects([supermarket, shop], 'sam')).toEqual([supermarket])
  expect(searchProjects([supermarket, shop], 'BOOTCAMP')).toEqual([supermarket])
})

it('should return an empty array if no projects match the search query', () => {
  const shop = { title: 'shop', summary: 'An Online Shop Personal Project' }
  const supermarket = { title: 'Sam Market', summary: 'A local supermarket for front-end bootcamp' }
  const res = searchProjects([supermarket, shop], 'nonexistent')
  expect(res).toEqual([])
})

it('should match both English and Persian titles/summaries across all 32 canonical projects', () => {
  const groceryMatches = searchProjects(projects, 'grocery')
  expect(groceryMatches.some((p) => p.id === 'sam-market')).toBe(true)
  expect(groceryMatches.some((p) => p.id === 'sabzkale')).toBe(true)

  const planetEn = searchProjects(projects, 'Molecular Planet')
  expect(planetEn.map((p) => p.id)).toEqual(['molecular-planet'])

  const planetFa = searchProjects(projects, 'سیاره مولکولی')
  expect(planetFa.map((p) => p.id)).toEqual(['molecular-planet'])

  const clinicEn = searchProjects(projects, 'Golpour')
  expect(clinicEn.map((p) => p.id)).toEqual(['beauty-clinic'])

  const cinemaEn = searchProjects(projects, 'Cinema Ticket Reservation')
  expect(cinemaEn.map((p) => p.id)).toEqual(['cinema-reservation'])
})
