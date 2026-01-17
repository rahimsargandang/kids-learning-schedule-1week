import { Activity, TopicId } from './types'

const activitiesByTopic: Record<TopicId, Activity[]> = {
  numbers: [
    { id: 'num1', title: 'Counting Jumping Jacks', description: 'Do jumping jacks while counting from 1 to 20!', duration: 15, type: 'physical', icon: '🏃' },
    { id: 'num2', title: 'Number Coloring Page', description: 'Color pictures while learning numbers 1-10', duration: 20, type: 'worksheet', icon: '✏️' },
    { id: 'num3', title: 'Block Stacking', description: 'Stack blocks and count how many you used', duration: 20, type: 'game', icon: '🧱' },
    { id: 'num4', title: 'Number Song Time', description: 'Sing along to fun counting songs', duration: 15, type: 'video', icon: '🎬' },
    { id: 'num5', title: 'Finger Counting', description: 'Practice showing numbers with your fingers', duration: 10, type: 'game', icon: '✋' },
    { id: 'num6', title: 'Number Hunt', description: 'Find and count objects around the room', duration: 20, type: 'physical', icon: '🔍' },
    { id: 'num7', title: 'Dot-to-Dot Drawing', description: 'Connect the dots to reveal fun pictures', duration: 20, type: 'worksheet', icon: '📝' },
    { id: 'num8', title: 'Number Craft', description: 'Create numbers with playdough or clay', duration: 25, type: 'craft', icon: '🎨' },
    { id: 'num9', title: 'Counting Story', description: 'Listen to a story about counting adventures', duration: 15, type: 'story', icon: '📖' },
    { id: 'num10', title: 'Number Bingo', description: 'Play bingo with numbers 1-10', duration: 20, type: 'game', icon: '🎯' },
  ],
  animals: [
    { id: 'ani1', title: 'Animal Sounds Game', description: 'Listen and guess which animal makes each sound', duration: 15, type: 'game', icon: '🔊' },
    { id: 'ani2', title: 'Animal Dance', description: 'Move like different animals - hop like a bunny, stomp like an elephant!', duration: 20, type: 'physical', icon: '💃' },
    { id: 'ani3', title: 'Animal Coloring', description: 'Color your favorite zoo and farm animals', duration: 25, type: 'worksheet', icon: '🖍️' },
    { id: 'ani4', title: 'Animal Documentary', description: 'Watch kid-friendly videos about wild animals', duration: 20, type: 'video', icon: '🎥' },
    { id: 'ani5', title: 'Paper Plate Animals', description: 'Create fun animals from paper plates', duration: 25, type: 'craft', icon: '🎭' },
    { id: 'ani6', title: 'Animal Yoga', description: 'Do yoga poses named after animals', duration: 15, type: 'physical', icon: '🧘' },
    { id: 'ani7', title: 'Animal Matching', description: 'Match baby animals to their parents', duration: 15, type: 'game', icon: '🎴' },
    { id: 'ani8', title: 'Animal Story Time', description: 'Read stories about friendly animals', duration: 20, type: 'story', icon: '📚' },
    { id: 'ani9', title: 'Animal Puppets', description: 'Make simple animal finger puppets', duration: 25, type: 'craft', icon: '🎪' },
    { id: 'ani10', title: 'Animal Habitat Game', description: 'Learn where different animals live', duration: 20, type: 'game', icon: '🏠' },
  ],
  food: [
    { id: 'food1', title: 'Healthy Food Sorting', description: 'Sort foods into healthy and treat categories', duration: 15, type: 'game', icon: '🥗' },
    { id: 'food2', title: 'Fruit & Veggie Colors', description: 'Learn about colorful fruits and vegetables', duration: 20, type: 'worksheet', icon: '🌈' },
    { id: 'food3', title: 'Play Kitchen Time', description: 'Pretend to cook a yummy meal', duration: 25, type: 'game', icon: '👨‍🍳' },
    { id: 'food4', title: 'Food Art', description: 'Create art using food shapes - stamp with veggies!', duration: 25, type: 'craft', icon: '🥕' },
    { id: 'food5', title: 'Cooking Show Video', description: 'Watch a kid-friendly cooking demonstration', duration: 15, type: 'video', icon: '📺' },
    { id: 'food6', title: 'Food Group Song', description: 'Sing and dance about food groups', duration: 15, type: 'physical', icon: '🎶' },
    { id: 'food7', title: 'Restaurant Game', description: 'Play restaurant and take food orders', duration: 20, type: 'game', icon: '🍽️' },
    { id: 'food8', title: 'Paper Plate Meal', description: 'Create a balanced meal craft with paper', duration: 25, type: 'craft', icon: '🍴' },
    { id: 'food9', title: 'Hungry Caterpillar Story', description: 'Read stories about food and eating', duration: 20, type: 'story', icon: '🐛' },
    { id: 'food10', title: 'Food Tasting Adventure', description: 'Try new healthy snacks (with parent help)', duration: 20, type: 'physical', icon: '😋' },
  ],
  colors: [
    { id: 'col1', title: 'Color Scavenger Hunt', description: 'Find objects of each color in your home', duration: 20, type: 'physical', icon: '🔍' },
    { id: 'col2', title: 'Rainbow Art', description: 'Create a beautiful rainbow painting', duration: 25, type: 'craft', icon: '🌈' },
    { id: 'col3', title: 'Color Mixing Magic', description: 'Mix primary colors to make new ones', duration: 20, type: 'craft', icon: '🪄' },
    { id: 'col4', title: 'Color Song Dance', description: 'Dance and move when you hear your color', duration: 15, type: 'physical', icon: '💃' },
    { id: 'col5', title: 'Color by Number', description: 'Color pictures using the number guide', duration: 20, type: 'worksheet', icon: '🎨' },
    { id: 'col6', title: 'Color Sorting Game', description: 'Sort objects by their colors', duration: 15, type: 'game', icon: '🗂️' },
    { id: 'col7', title: 'Color Video Adventure', description: 'Watch videos about colors in nature', duration: 15, type: 'video', icon: '🎬' },
    { id: 'col8', title: 'Colored Pasta Art', description: 'Create art with colored pasta shapes', duration: 25, type: 'craft', icon: '🍝' },
    { id: 'col9', title: 'Color Story Time', description: 'Read books about colors and feelings', duration: 15, type: 'story', icon: '📖' },
    { id: 'col10', title: 'I Spy Colors', description: 'Play I Spy focusing on different colors', duration: 15, type: 'game', icon: '👀' },
  ],
  shapes: [
    { id: 'sha1', title: 'Shape Hunt', description: 'Find shapes all around your home', duration: 20, type: 'physical', icon: '🔍' },
    { id: 'sha2', title: 'Shape Collage', description: 'Cut and paste shapes to make pictures', duration: 25, type: 'craft', icon: '✂️' },
    { id: 'sha3', title: 'Shape Tracing', description: 'Trace and draw different shapes', duration: 20, type: 'worksheet', icon: '✏️' },
    { id: 'sha4', title: 'Shape Body Game', description: 'Make shapes with your body or friends', duration: 15, type: 'physical', icon: '🤸' },
    { id: 'sha5', title: 'Building with Shapes', description: 'Use shape blocks to build structures', duration: 25, type: 'game', icon: '🏗️' },
    { id: 'sha6', title: 'Shape Song Time', description: 'Sing songs about circles, squares, and triangles', duration: 15, type: 'video', icon: '🎵' },
    { id: 'sha7', title: 'Shape Sorting', description: 'Sort objects by their shapes', duration: 15, type: 'game', icon: '📦' },
    { id: 'sha8', title: 'Shape Stamps', description: 'Create pictures using shape stamps', duration: 25, type: 'craft', icon: '🎨' },
    { id: 'sha9', title: 'Shape Story', description: 'Read stories about shape adventures', duration: 15, type: 'story', icon: '📚' },
    { id: 'sha10', title: 'Shape Puzzle', description: 'Complete puzzles with different shapes', duration: 20, type: 'game', icon: '🧩' },
  ],
  letters: [
    { id: 'let1', title: 'Letter of the Day', description: 'Learn a new letter with fun activities', duration: 20, type: 'worksheet', icon: '📝' },
    { id: 'let2', title: 'Alphabet Song', description: 'Sing and dance to the alphabet song', duration: 15, type: 'video', icon: '🎶' },
    { id: 'let3', title: 'Letter Crafts', description: 'Create letters with craft materials', duration: 25, type: 'craft', icon: '🎨' },
    { id: 'let4', title: 'Letter Hunt', description: 'Find letters in books and around the house', duration: 20, type: 'physical', icon: '🔎' },
    { id: 'let5', title: 'Name Practice', description: 'Practice writing your name', duration: 20, type: 'worksheet', icon: '✍️' },
    { id: 'let6', title: 'Alphabet Yoga', description: 'Make letter shapes with your body', duration: 15, type: 'physical', icon: '🧘' },
    { id: 'let7', title: 'Letter Matching', description: 'Match uppercase and lowercase letters', duration: 15, type: 'game', icon: '🎯' },
    { id: 'let8', title: 'Story Time', description: 'Read alphabet books together', duration: 20, type: 'story', icon: '📖' },
    { id: 'let9', title: 'Letter Sounds', description: 'Learn what sounds each letter makes', duration: 20, type: 'game', icon: '🔊' },
    { id: 'let10', title: 'Sand Writing', description: 'Practice writing letters in sand or salt', duration: 20, type: 'craft', icon: '🏖️' },
  ],
  nature: [
    { id: 'nat1', title: 'Nature Walk', description: 'Explore outside and observe plants and animals', duration: 25, type: 'physical', icon: '🚶' },
    { id: 'nat2', title: 'Leaf Art', description: 'Collect leaves and create nature art', duration: 25, type: 'craft', icon: '🍂' },
    { id: 'nat3', title: 'Weather Watch', description: 'Learn about different types of weather', duration: 15, type: 'game', icon: '☀️' },
    { id: 'nat4', title: 'Plant a Seed', description: 'Plant seeds and learn how plants grow', duration: 20, type: 'craft', icon: '🌱' },
    { id: 'nat5', title: 'Nature Documentary', description: 'Watch videos about forests and oceans', duration: 20, type: 'video', icon: '🎥' },
    { id: 'nat6', title: 'Bug Hunt', description: 'Look for insects and learn about them', duration: 20, type: 'physical', icon: '🐞' },
    { id: 'nat7', title: 'Seasons Learning', description: 'Discover what happens in each season', duration: 20, type: 'worksheet', icon: '🗓️' },
    { id: 'nat8', title: 'Rock Collection', description: 'Find and sort different types of rocks', duration: 20, type: 'physical', icon: '🪨' },
    { id: 'nat9', title: 'Nature Story', description: 'Read stories about nature and environment', duration: 15, type: 'story', icon: '📚' },
    { id: 'nat10', title: 'Cloud Watching', description: 'Find shapes in the clouds', duration: 15, type: 'game', icon: '☁️' },
  ],
  music: [
    { id: 'mus1', title: 'Dance Party', description: 'Dance to your favorite songs', duration: 20, type: 'physical', icon: '💃' },
    { id: 'mus2', title: 'DIY Instruments', description: 'Make musical instruments from household items', duration: 25, type: 'craft', icon: '🥁' },
    { id: 'mus3', title: 'Singing Time', description: 'Learn and sing new children songs', duration: 20, type: 'video', icon: '🎤' },
    { id: 'mus4', title: 'Rhythm Game', description: 'Clap along to different rhythms', duration: 15, type: 'game', icon: '👏' },
    { id: 'mus5', title: 'Musical Freeze', description: 'Dance when music plays, freeze when it stops!', duration: 15, type: 'physical', icon: '🧊' },
    { id: 'mus6', title: 'Instrument Sounds', description: 'Learn what different instruments sound like', duration: 15, type: 'video', icon: '🎸' },
    { id: 'mus7', title: 'Music Coloring', description: 'Color pictures of instruments', duration: 20, type: 'worksheet', icon: '🖍️' },
    { id: 'mus8', title: 'Sound Matching', description: 'Match instruments to their sounds', duration: 15, type: 'game', icon: '🔊' },
    { id: 'mus9', title: 'Lullaby Time', description: 'Listen to calming music and relax', duration: 15, type: 'story', icon: '🌙' },
    { id: 'mus10', title: 'Marching Band', description: 'March around while playing instruments', duration: 20, type: 'physical', icon: '🎺' },
  ],
}

export function getActivitiesForTopic(topicId: TopicId): Activity[] {
  return activitiesByTopic[topicId] || []
}

export function getRandomActivities(topicId: TopicId, count: number = 4): Activity[] {
  const allActivities = getActivitiesForTopic(topicId)
  const shuffled = [...allActivities].sort(() => Math.random() - 0.5)

  // Select activities that fit within 90 minutes (1.5 hours)
  const selected: Activity[] = []
  let totalDuration = 0
  const targetDuration = 90 // 1.5 hours in minutes

  for (const activity of shuffled) {
    if (selected.length >= count) break
    if (totalDuration + activity.duration <= targetDuration) {
      selected.push(activity)
      totalDuration += activity.duration
    }
  }

  // If we couldn't fit enough activities, just take the first few
  if (selected.length < count) {
    return shuffled.slice(0, count)
  }

  return selected
}

export function getActivityTypeIcon(type: Activity['type']): string {
  const icons: Record<Activity['type'], string> = {
    game: '🎮',
    craft: '✂️',
    video: '📺',
    worksheet: '📝',
    physical: '🏃',
    story: '📖',
  }
  return icons[type]
}

export function getActivityTypeLabel(type: Activity['type']): string {
  const labels: Record<Activity['type'], string> = {
    game: 'Game',
    craft: 'Craft',
    video: 'Video',
    worksheet: 'Worksheet',
    physical: 'Active Play',
    story: 'Story Time',
  }
  return labels[type]
}
