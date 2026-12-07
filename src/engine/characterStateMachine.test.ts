import { describe, expect, it } from 'vitest';
import { isWardrobeHatId, isWardrobeOutfitId } from '../data/characterProfile';
import {
  computeWalkDurationMs,
  getEmoteForAction,
  getGazeTransform,
  getHeadphonesMode,
  getInitialCharacterAction,
  getWaypointForFocus,
  pickClockAwareIdleAction,
  resolveGazeFromHoverTitle,
} from './characterStateMachine';

describe('characterStateMachine', () => {
  it('skips entrance animation when reduced motion is enabled', () => {
    expect(getInitialCharacterAction(false)).toBe('entering');
    expect(getInitialCharacterAction(true)).toBe('seated-idle');
  });

  it('moves headphones onto ears at dusk/night and keeps around neck during daylight', () => {
    expect(getHeadphonesMode('dawn')).toBe('around-neck');
    expect(getHeadphonesMode('morning')).toBe('around-neck');
    expect(getHeadphonesMode('midday')).toBe('around-neck');
    expect(getHeadphonesMode('golden')).toBe('around-neck');
    expect(getHeadphonesMode('dusk')).toBe('on-ears');
    expect(getHeadphonesMode('night')).toBe('on-ears');
  });

  it('selects clock-appropriate idle rhythms and emotes', () => {
    expect(pickClockAwareIdleAction('dawn', 0)).toBe('coffee-sip');
    expect(pickClockAwareIdleAction('midday', 1)).toBe('thinking');
    expect(pickClockAwareIdleAction('golden', 1)).toBe('stretching');
    expect(getEmoteForAction('typing', 'morning')).toBe('code');
    expect(getEmoteForAction('typing', 'night')).toBe('music');
    expect(getEmoteForAction('coffee-sip', 'dawn')).toBe('coffee');
    expect(getEmoteForAction('thinking', 'midday')).toBe('idea');
  });

  it('maps hovered studio objects accurately to directional gaze transforms', () => {
    expect(resolveGazeFromHoverTitle('FHIR Synthetic Server')).toBe('left');
    expect(resolveGazeFromHoverTitle('Studio Clock · 5:30 PM')).toBe('up-left');
    expect(resolveGazeFromHoverTitle('Achievement Wall')).toBe('up');
    expect(resolveGazeFromHoverTitle('Career Whiteboard & Calendar')).toBe('up-right');
    expect(resolveGazeFromHoverTitle('Skill Wardrobe')).toBe('right');
    expect(resolveGazeFromHoverTitle('Studio Companion')).toBe('down-right');
    expect(resolveGazeFromHoverTitle(null)).toBe('center');

    const leftTransform = getGazeTransform('left');
    const rightTransform = getGazeTransform('right');
    expect(leftTransform.glassesShiftX).toBeLessThan(0);
    expect(rightTransform.glassesShiftX).toBeGreaterThan(0);
  });

  it('calculates proportional walk duration and zeroes it under reduced motion', () => {
    expect(computeWalkDurationMs(800, 386, false)).toBeGreaterThanOrEqual(460);
    expect(computeWalkDurationMs(800, 386, true)).toBe(0);
    expect(computeWalkDurationMs(800, 804, false)).toBe(0);
  });

  it('provides clean zone waypoints and valid wardrobe outfit/hat guards', () => {
    const shelves = getWaypointForFocus('shelves');
    const wardrobe = getWaypointForFocus('wardrobe');
    const contact = getWaypointForFocus('contact');
    expect(shelves.x).toBeLessThan(500);
    expect(wardrobe.x).toBeGreaterThan(1200);
    expect(contact.speech).toContain("Let's build");

    expect(isWardrobeOutfitId('python-pyspark')).toBe(true);
    expect(isWardrobeOutfitId('databricks-airflow')).toBe(false);
    expect(isWardrobeHatId('ms-cs-baylor')).toBe(true);
    expect(isWardrobeHatId('python-pyspark')).toBe(false);
  });
});
