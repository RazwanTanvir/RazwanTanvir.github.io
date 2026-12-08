import type { CharacterAction, CharacterFacing } from './characterStateMachine';

export interface CharacterPoseTargets {
  torsoLeanDeg: number;
  torsoOffsetY: number;
  leftArmDeg: number;
  rightArmDeg: number;
  leftForearmBendDeg: number;
  rightForearmBendDeg: number;
  showMugInRightHand: boolean;
  isWavingRight: boolean;
  isTyping: boolean;
  isWalking: boolean;
}

/**
 * Continuous pose solver mapping any (action, facing) pair into persistent joint angles.
 * Keeping every limb mounted and driving angles via spring physics eliminates 1-frame snaps!
 */
export function solveCharacterPose(
  action: CharacterAction,
  facing: CharacterFacing,
): CharacterPoseTargets {
  const isBackView = facing === 'work';

  if (action === 'walking' || action === 'entering') {
    return {
      torsoLeanDeg: facing === 'left' ? -4 : 4,
      torsoOffsetY: 0,
      leftArmDeg: 14,
      rightArmDeg: -14,
      leftForearmBendDeg: 12,
      rightForearmBendDeg: -12,
      showMugInRightHand: false,
      isWavingRight: false,
      isTyping: false,
      isWalking: true,
    };
  }

  if (action === 'coffee-sip') {
    return {
      torsoLeanDeg: -2,
      torsoOffsetY: 0,
      leftArmDeg: 12,
      rightArmDeg: -42,
      leftForearmBendDeg: -14,
      rightForearmBendDeg: -58,
      showMugInRightHand: true,
      isWavingRight: false,
      isTyping: false,
      isWalking: false,
    };
  }

  if (action === 'stretching') {
    return {
      torsoLeanDeg: 0,
      torsoOffsetY: -5,
      leftArmDeg: 146,
      rightArmDeg: -146,
      leftForearmBendDeg: -16,
      rightForearmBendDeg: 16,
      showMugInRightHand: false,
      isWavingRight: false,
      isTyping: false,
      isWalking: false,
    };
  }

  if (action === 'thinking') {
    return {
      torsoLeanDeg: -3,
      torsoOffsetY: -1,
      leftArmDeg: 14,
      rightArmDeg: -68,
      leftForearmBendDeg: -16,
      rightForearmBendDeg: -64,
      showMugInRightHand: false,
      isWavingRight: false,
      isTyping: false,
      isWalking: false,
    };
  }

  if (action === 'extended-wave' || (action === 'presenting' && facing === 'front')) {
    return {
      torsoLeanDeg: -2,
      torsoOffsetY: 0,
      leftArmDeg: 10,
      rightArmDeg: -136,
      leftForearmBendDeg: -8,
      rightForearmBendDeg: -18,
      showMugInRightHand: false,
      isWavingRight: true,
      isTyping: false,
      isWalking: false,
    };
  }

  if (action === 'petting') {
    return {
      torsoLeanDeg: 11,
      torsoOffsetY: 6,
      leftArmDeg: 14,
      rightArmDeg: -32,
      leftForearmBendDeg: -8,
      rightForearmBendDeg: 18,
      showMugInRightHand: false,
      isWavingRight: false,
      isTyping: false,
      isWalking: false,
    };
  }

  if (action === 'presenting' || action === 'try-on') {
    const pointLeft = facing === 'left';
    return {
      torsoLeanDeg: pointLeft ? -4 : 4,
      torsoOffsetY: 0,
      leftArmDeg: pointLeft ? 112 : 10,
      rightArmDeg: pointLeft ? -10 : -112,
      leftForearmBendDeg: pointLeft ? 10 : -8,
      rightForearmBendDeg: pointLeft ? 8 : -10,
      showMugInRightHand: false,
      isWavingRight: false,
      isTyping: false,
      isWalking: false,
    };
  }

  // Typing or Seated Idle at the 43" curved monitor
  return {
    torsoLeanDeg: 0,
    torsoOffsetY: 0,
    leftArmDeg: isBackView ? 28 : 16,
    rightArmDeg: isBackView ? -28 : -16,
    leftForearmBendDeg: isBackView ? -38 : -22,
    rightForearmBendDeg: isBackView ? 38 : 22,
    showMugInRightHand: false,
    isWavingRight: false,
    isTyping: action === 'typing',
    isWalking: false,
  };
}
