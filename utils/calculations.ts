
import { AgeDetails, Generation } from '../types';
import { GENERATIONS } from '../constants';

export const calculateAgeDetails = (dob: string): AgeDetails => {
  const birthDate = new Date(dob);
  const today = new Date();
  
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (months < 0 || (months === 0 && days < 0)) {
    years--;
    months += 12;
  }
  
  if (days < 0) {
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
    months--;
  }

  const diffTime = Math.abs(today.getTime() - birthDate.getTime());
  const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const birthYear = birthDate.getFullYear();
  let generation: Generation = 'Next-Gen';

  for (const [gen, data] of Object.entries(GENERATIONS)) {
    if (birthYear >= data.start && birthYear <= data.end) {
      generation = gen as Generation;
      break;
    }
  }

  return { years, months, days, totalDays, generation };
};
