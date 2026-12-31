import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade4to3() {
  return <GradePage grade={grades['4to3']} />;
}
