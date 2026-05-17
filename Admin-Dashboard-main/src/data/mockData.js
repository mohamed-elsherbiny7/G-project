const initialParentsData = [
  {
    id: 1, name: 'محمد علي', email: 'mohamed@example.com', password: 'pass123', nationalId: '29001010123456', phone: '01012345678', loginCount: 45, usageHours: 32, watchedVideos: [
      { id: 301, title: 'فهم نفسية الطفل', duration: '20 دقيقة', date: '2023-10-25' },
      { id: 302, title: 'تعزيز الثقة بالنفس', duration: '15 دقيقة', date: '2023-10-22' },
    ]
  },
  {
    id: 2, name: 'أحمد حسن', email: 'ahmed@example.com', password: 'pass123', nationalId: '28505050123456', phone: '01122334455', loginCount: 12, usageHours: 8, watchedVideos: [
      { id: 301, title: 'فهم نفسية الطفل', duration: '20 دقيقة', date: '2023-10-20' },
    ]
  },
  {
    id: 3, name: 'سارة محمود', email: 'sara@example.com', password: 'pass123', nationalId: '29202020123456', phone: '01299887766', loginCount: 89, usageHours: 65, watchedVideos: [
      { id: 301, title: 'فهم نفسية الطفل', duration: '20 دقيقة', date: '2023-10-26' },
      { id: 302, title: 'تعزيز الثقة بالنفس', duration: '15 دقيقة', date: '2023-10-24' },
    ]
  },
  { id: 4, name: 'ليلى إبراهيم', email: 'layla@example.com', password: 'pass123', nationalId: '29508080123456', phone: '01555443322', loginCount: 67, usageHours: 48, watchedVideos: [] },
  {
    id: 5, name: 'خالد عبد الله', email: 'khaled@example.com', password: 'pass123', nationalId: '28010100123456', phone: '01011223344', loginCount: 33, usageHours: 25, watchedVideos: [
      { id: 302, title: 'تعزيز الثقة بالنفس', duration: '15 دقيقة', date: '2023-10-18' },
    ]
  },
  { id: 6, name: 'منى يوسف', email: 'mona@example.com', password: 'pass123', nationalId: '28812120123456', phone: '01566778899', loginCount: 55, usageHours: 40, watchedVideos: [] },
  { id: 7, name: 'عمر سالم', email: 'omar@example.com', password: 'pass123', nationalId: '29303030123456', phone: '01033445566', loginCount: 22, usageHours: 15, watchedVideos: [] },
  {
    id: 8, name: 'نادية كامل', email: 'nadia@example.com', password: 'pass123', nationalId: '29111110123456', phone: '01277889900', loginCount: 78, usageHours: 55, watchedVideos: [
      { id: 301, title: 'فهم نفسية الطفل', duration: '20 دقيقة', date: '2023-10-15' },
    ]
  },
];

const savedParents = localStorage.getItem('parentsData');
export const parentsData = savedParents ? JSON.parse(savedParents) : initialParentsData;

export const updateParentsData = (newData) => {
  localStorage.setItem('parentsData', JSON.stringify(newData));
  parentsData.length = 0;
  parentsData.push(...newData);
};

const initialChildrenData = [
  { id: 1, name: 'ياسين محمد', nationalId: '31501010123456', gender: 'male', parentId: 1, parent: 'محمد علي', meds: ['لا يوجد'], age: 7, usageHours: 120, watchedVideos: [], skills: { piano: { pts: 400 }, xylophone: { pts: 200 }, puzzle: { pts: 120 }, memoryMatching: { pts: 60 }, animalSounds: { pts: 90 }, ShapeAndShadow: { pts: 150 }, scribble: { pts: 80 }, animalColoring: { pts: 110 }, drawAndColor: { pts: 70 } } },
  { id: 2, name: 'سلمى أحمد', nationalId: '31605050123456', gender: 'female', parentId: 2, parent: 'أحمد حسن', meds: ['فيتامين د'], age: 6, usageHours: 85, watchedVideos: [], skills: { piano: { pts: 180 }, xylophone: { pts: 210 }, puzzle: { pts: 120 }, memoryMatching: { pts: 160 }, animalSounds: { pts: 200 }, ShapeAndShadow: { pts: 130 }, scribble: { pts: 140 }, animalColoring: { pts: 190 }, drawAndColor: { pts: 155 } } },
  { id: 3, name: 'مريم سارة', nationalId: '31402020123456', gender: 'female', parentId: 3, parent: 'سارة محمود', meds: ['لا يوجد'], age: 8, usageHours: 150, watchedVideos: [], skills: { piano: { pts: 180 }, xylophone: { pts: 82 }, puzzle: { pts: 200 }, memoryMatching: { pts: 200 }, animalSounds: { pts: 180 }, ShapeAndShadow: { pts: 220 }, scribble: { pts: 190 }, animalColoring: { pts: 160 }, drawAndColor: { pts: 210 } } },
  { id: 4, name: 'إياد ليلى', nationalId: '31508080123456', gender: 'male', parentId: 4, parent: 'ليلى إبراهيم', meds: ['أوميجا 3'], age: 7, usageHours: 40, watchedVideos: [], skills: { piano: { pts: 180 }, xylophone: { pts: 120 }, puzzle: { pts: 80 }, memoryMatching: { pts: 35 }, animalSounds: { pts: 200 }, ShapeAndShadow: { pts: 50 }, scribble: { pts: 60 }, animalColoring: { pts: 90 }, drawAndColor: { pts: 45 } } },
  { id: 5, name: 'زياد محمد', nationalId: '31310100123456', gender: 'male', parentId: 1, parent: 'محمد علي', meds: ['لا يوجد'], age: 9, usageHours: 95, watchedVideos: [], skills: { piano: { pts: 80 }, xylophone: { pts: 180 }, puzzle: { pts: 200 }, memoryMatching: { pts: 65 }, animalSounds: { pts: 96 }, ShapeAndShadow: { pts: 110 }, scribble: { pts: 120 }, animalColoring: { pts: 130 }, drawAndColor: { pts: 140 } } },
  { id: 6, name: 'نور خالد', nationalId: '31712120123456', gender: 'female', parentId: 5, parent: 'خالد عبد الله', meds: ['لا يوجد'], age: 5, usageHours: 60, watchedVideos: [], skills: { piano: { pts: 300 }, xylophone: { pts: 150 }, puzzle: { pts: 100 }, memoryMatching: { pts: 120 }, animalSounds: { pts: 140 }, ShapeAndShadow: { pts: 160 }, scribble: { pts: 110 }, animalColoring: { pts: 170 }, drawAndColor: { pts: 125 } } },
  { id: 7, name: 'عمر منى', nationalId: '31403030123456', gender: 'male', parentId: 6, parent: 'منى يوسف', meds: ['لا يوجد'], age: 8, usageHours: 110, watchedVideos: [], skills: { piano: { pts: 250 }, xylophone: { pts: 190 }, puzzle: { pts: 180 }, memoryMatching: { pts: 170 }, animalSounds: { pts: 160 }, ShapeAndShadow: { pts: 185 }, scribble: { pts: 150 }, animalColoring: { pts: 195 }, drawAndColor: { pts: 175 } } },
  { id: 8, name: 'ليلى خالد', nationalId: '31511110123456', gender: 'female', parentId: 5, parent: 'خالد عبد الله', meds: ['لا يوجد'], age: 7, usageHours: 75, watchedVideos: [], skills: { piano: { pts: 200 }, xylophone: { pts: 140 }, puzzle: { pts: 220 }, memoryMatching: { pts: 150 }, animalSounds: { pts: 130 }, ShapeAndShadow: { pts: 165 }, scribble: { pts: 145 }, animalColoring: { pts: 155 }, drawAndColor: { pts: 140 } } },
  { id: 9, name: 'يوسف عمر', nationalId: '31603030123456', gender: 'male', parentId: 7, parent: 'عمر سالم', meds: ['لا يوجد'], age: 6, usageHours: 50, watchedVideos: [], skills: { piano: { pts: 150 }, xylophone: { pts: 100 }, puzzle: { pts: 120 }, memoryMatching: { pts: 90 }, animalSounds: { pts: 110 }, ShapeAndShadow: { pts: 130 }, scribble: { pts: 115 }, animalColoring: { pts: 125 }, drawAndColor: { pts: 105 } } },
  { id: 10, name: 'سارة نادية', nationalId: '31311110123456', gender: 'female', parentId: 8, parent: 'نادية كامل', meds: ['لا يوجد'], age: 9, usageHours: 130, watchedVideos: [], skills: { piano: { pts: 350 }, xylophone: { pts: 250 }, puzzle: { pts: 280 }, memoryMatching: { pts: 260 }, animalSounds: { pts: 240 }, ShapeAndShadow: { pts: 270 }, scribble: { pts: 255 }, animalColoring: { pts: 265 }, drawAndColor: { pts: 245 } } },
];

const savedChildren = localStorage.getItem('childrenData');
let parsedChildren = savedChildren ? JSON.parse(savedChildren) : initialChildrenData;

// Force reset if old keys are found
if (parsedChildren.length > 0 && parsedChildren[0].skills && parsedChildren[0].skills.colors) {
  parsedChildren = initialChildrenData;
  localStorage.setItem('childrenData', JSON.stringify(initialChildrenData));
}

export const childrenData = parsedChildren;

export const updateChildrenData = (newData) => {
  localStorage.setItem('childrenData', JSON.stringify(newData));
  childrenData.length = 0;
  childrenData.push(...newData);
};

export const getChildTotalScore = (child) =>
  child && child.skills ? Object.values(child.skills).reduce((sum, skill) => sum + (skill.pts || 0), 0) : 0;

export const getChildrenCountByParent = (parentId) =>
  childrenData.filter((child) => child.parentId === parentId).length;


