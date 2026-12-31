import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade6to5() {
  return <GradePage grade={grades['6to5']} />;
}
