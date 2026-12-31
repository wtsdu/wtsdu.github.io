import React from 'react';
import GradePage from './GradePage';
import { grades } from './gradeData';

export default function Grade10to9() {
  return <GradePage grade={grades['10to9']} />;
}
