import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade9to8() {
  return <GradePage grade={grades['9to8']} />;
}
