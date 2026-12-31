import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade2to1() {
  return <GradePage grade={grades['2to1']} />;
}
