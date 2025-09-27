export type Item = {
  id: string;
  src: string;
  w: number;
  h: number;
  tags: string[];
  alt: string;
  authorName: string;
  authorAvatar: string;
};

export const items: Item[] = [
  { id: "1", src: "https://picsum.photos/seed/1001/900/600", w: 900, h: 600, tags: ["village", "nature", "landscape"], alt: "Village landscape - horizontal", authorName: "Alex Doe", authorAvatar: "https://i.pravatar.cc/100?img=1" },
  { id: "2", src: "https://picsum.photos/seed/1002/600/900", w: 600, h: 900, tags: ["portrait", "people"], alt: "Portrait - vertical", authorName: "Jamie Lee", authorAvatar: "https://i.pravatar.cc/100?img=2" },
  { id: "3", src: "https://picsum.photos/seed/1003/700/700", w: 700, h: 700, tags: ["square", "city"], alt: "City square", authorName: "Sam Patel", authorAvatar: "https://i.pravatar.cc/100?img=3" },
  { id: "4", src: "https://picsum.photos/seed/1004/1000/650", w: 1000, h: 650, tags: ["mountains", "nature"], alt: "Mountain range", authorName: "Riley Chen", authorAvatar: "https://i.pravatar.cc/100?img=4" },
  { id: "5", src: "https://picsum.photos/seed/1005/650/1000", w: 650, h: 1000, tags: ["architecture", "vertical"], alt: "Tall building", authorName: "Jordan Park", authorAvatar: "https://i.pravatar.cc/100?img=5" },
  { id: "6", src: "https://picsum.photos/seed/1006/800/800", w: 800, h: 800, tags: ["square", "texture"], alt: "Texture square", authorName: "Taylor Kim", authorAvatar: "https://i.pravatar.cc/100?img=6" },
  { id: "7", src: "https://picsum.photos/seed/1007/900/600", w: 900, h: 600, tags: ["sea", "beach", "horizontal"], alt: "Sea and beach", authorName: "Morgan Yu", authorAvatar: "https://i.pravatar.cc/100?img=7" },
  { id: "8", src: "https://picsum.photos/seed/1008/600/900", w: 600, h: 900, tags: ["forest", "trees"], alt: "Forest trail", authorName: "Avery Quinn", authorAvatar: "https://i.pravatar.cc/100?img=8" },
  { id: "9", src: "https://picsum.photos/seed/1009/700/700", w: 700, h: 700, tags: ["animal", "wildlife"], alt: "Wildlife", authorName: "Casey Lin", authorAvatar: "https://i.pravatar.cc/100?img=9" },
  { id: "10", src: "https://picsum.photos/seed/1010/1100/700", w: 1100, h: 700, tags: ["city", "night"], alt: "City at night", authorName: "Chris Stone", authorAvatar: "https://i.pravatar.cc/100?img=10" },
  { id: "11", src: "https://picsum.photos/seed/1011/700/1100", w: 700, h: 1100, tags: ["portrait", "fashion"], alt: "Fashion portrait", authorName: "Pat Rivera", authorAvatar: "https://i.pravatar.cc/100?img=11" },
  { id: "12", src: "https://picsum.photos/seed/1012/800/800", w: 800, h: 800, tags: ["food", "square"], alt: "Food flatlay", authorName: "Drew Adams", authorAvatar: "https://i.pravatar.cc/100?img=12" },
  { id: "13", src: "https://picsum.photos/seed/1013/950/650", w: 950, h: 650, tags: ["travel", "landscape"], alt: "Travel scene", authorName: "Alex Doe", authorAvatar: "https://i.pravatar.cc/100?img=13" },
  { id: "14", src: "https://picsum.photos/seed/1014/650/950", w: 650, h: 950, tags: ["street", "vertical"], alt: "Street vertical", authorName: "Jamie Lee", authorAvatar: "https://i.pravatar.cc/100?img=14" },
  { id: "15", src: "https://picsum.photos/seed/1015/750/750", w: 750, h: 750, tags: ["art", "pattern"], alt: "Art pattern", authorName: "Sam Patel", authorAvatar: "https://i.pravatar.cc/100?img=15" },
  { id: "16", src: "https://picsum.photos/seed/1016/1000/650", w: 1000, h: 650, tags: ["desert", "sand"], alt: "Desert dune", authorName: "Riley Chen", authorAvatar: "https://i.pravatar.cc/100?img=16" },
  { id: "17", src: "https://picsum.photos/seed/1017/650/1000", w: 650, h: 1000, tags: ["architecture", "interior"], alt: "Interior space", authorName: "Jordan Park", authorAvatar: "https://i.pravatar.cc/100?img=17" },
  { id: "18", src: "https://picsum.photos/seed/1018/800/800", w: 800, h: 800, tags: ["technology", "square"], alt: "Tech square", authorName: "Taylor Kim", authorAvatar: "https://i.pravatar.cc/100?img=18" },
  { id: "19", src: "https://picsum.photos/seed/1019/900/600", w: 900, h: 600, tags: ["river", "horizontal"], alt: "Calm river", authorName: "Morgan Yu", authorAvatar: "https://i.pravatar.cc/100?img=19" },
  { id: "20", src: "https://picsum.photos/seed/1020/600/900", w: 600, h: 900, tags: ["forest", "vertical"], alt: "Forest canopy", authorName: "Avery Quinn", authorAvatar: "https://i.pravatar.cc/100?img=20" },
  { id: "21", src: "https://picsum.photos/seed/1021/700/700", w: 700, h: 700, tags: ["minimal", "square"], alt: "Minimal square", authorName: "Casey Lin", authorAvatar: "https://i.pravatar.cc/100?img=21" },
  { id: "22", src: "https://picsum.photos/seed/1022/1050/700", w: 1050, h: 700, tags: ["ocean", "landscape"], alt: "Ocean waves", authorName: "Chris Stone", authorAvatar: "https://i.pravatar.cc/100?img=22" },
  { id: "23", src: "https://picsum.photos/seed/1023/700/1050", w: 700, h: 1050, tags: ["portrait", "creative"], alt: "Creative portrait", authorName: "Pat Rivera", authorAvatar: "https://i.pravatar.cc/100?img=23" },
  { id: "24", src: "https://picsum.photos/seed/1024/800/800", w: 800, h: 800, tags: ["square", "color"], alt: "Color splash", authorName: "Drew Adams", authorAvatar: "https://i.pravatar.cc/100?img=24" },
  { id: "25", src: "https://picsum.photos/seed/1025/950/650", w: 950, h: 650, tags: ["village", "nature"], alt: "Village road", authorName: "Alex Doe", authorAvatar: "https://i.pravatar.cc/100?img=25" },
  { id: "26", src: "httpsum.photos/seed/1026/650/950", w: 650, h: 950, tags: ["fashion", "editorial"], alt: "Editorial look", authorName: "Jamie Lee", authorAvatar: "https://i.pravatar.cc/100?img=26" },
  { id: "27", src: "https://picsum.photos/seed/1027/750/750", w: 750, h: 750, tags: ["object", "square"], alt: "Object", authorName: "Sam Patel", authorAvatar: "https://i.pravatar.cc/100?img=27" },
  { id: "28", src: "https://picsum.photos/seed/1028/1000/650", w: 1000, h: 650, tags: ["landscape", "sunset"], alt: "Sunset field", authorName: "Riley Chen", authorAvatar: "https://i.pravatar.cc/100?img=28" },
  { id: "29", src: "https://picsum.photos/seed/1029/650/1000", w: 650, h: 1000, tags: ["city", "vertical"], alt: "City tower", authorName: "Jordan Park", authorAvatar: "https://i.pravatar.cc/100?img=29" },
  { id: "30", src: "https://picsum.photos/seed/1030/800/800", w: 800, h: 800, tags: ["village", "square"], alt: "Village square", authorName: "Taylor Kim", authorAvatar: "https://i.pravatar.cc/100?img=30" },
];
