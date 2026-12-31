import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade5to4() {
  return <GradePage grade={grades['5to4']} />;
}
