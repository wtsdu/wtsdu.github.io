import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade3to2() {
  return <GradePage grade={grades['3to2']} />;
}
