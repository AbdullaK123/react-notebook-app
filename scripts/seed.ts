import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import { notebooks, notes } from '../db/schema';

const sqlite = new Database('db.sqlite');
const db = drizzle(sqlite);

// Seed data for notebooks
const notebookData = [
    {
        title: 'Personal Journal',
        description: 'Daily thoughts, reflections, and personal experiences',
    },
    {
        title: 'Work Projects',
        description: 'Notes and documentation for ongoing work projects',
    },
    {
        title: 'Book Notes',
        description: 'Key insights and quotes from books I\'ve read',
    },
    {
        title: 'Learning JavaScript',
        description: 'Study notes, code snippets, and concepts for mastering JavaScript',
    },
    {
        title: 'Recipe Collection',
        description: 'Favorite recipes and cooking experiments',
    },
    {
        title: 'Travel Plans',
        description: 'Ideas, itineraries, and notes for future travels',
    },
];

// Seed data for notes - organized by notebook topic
const notesByNotebook: Record<string, Array<{ title: string; content: string }>> = {
    'Personal Journal': [
        {
            title: 'Monday Morning Reflections',
            content: `Started the week with a refreshing morning walk. The weather was perfect - crisp air and clear skies. Been thinking a lot about work-life balance lately. Need to make more time for hobbies and personal projects.

Goals for this week:
- Finish reading current book
- Exercise at least 3 times
- Call mom and dad
- Work on side project for 5 hours

Grateful for good health and supportive friends.`,
        },
        {
            title: 'Thoughts on Productivity',
            content: `Realized today that my most productive hours are between 9 AM and 12 PM. After lunch, my focus tends to drift. Maybe I should restructure my day to tackle the hardest tasks in the morning.

Tips that have been working:
1. Turn off notifications during deep work
2. Use the Pomodoro technique (25 min work, 5 min break)
3. Keep a clean, organized workspace
4. Start with the most important task

Tomorrow I'll try starting with my most challenging task right away.`,
        },
        {
            title: 'Weekend Plans',
            content: `Thinking about making this weekend special. Maybe a hike in the mountains or visiting that new museum downtown.

Options:
- Mountain trail hike (weather permitting)
- Art museum exhibition
- Brunch with friends
- Farmer's market in the morning

Leaning towards the hike if the weather is nice. Need some time in nature.`,
        },
    ],
    'Work Projects': [
        {
            title: 'Q4 Goals and Objectives',
            content: `Key focus areas for the quarter:

1. Complete migration to new database system
   - Timeline: By mid-November
   - Team: Backend team + DBA
   - Risk: Data integrity during migration

2. Launch customer portal v2.0
   - New features: Dashboard, analytics, real-time updates
   - Timeline: End of December
   - Dependencies: API v3 completion

3. Improve test coverage to 85%
   - Current: 67%
   - Focus on critical paths first
   - Setup automated testing in CI/CD

4. Documentation overhaul
   - Update API docs
   - Create onboarding guides
   - Video tutorials for common tasks

Next steps: Schedule kick-off meetings with each team lead.`,
        },
        {
            title: 'Meeting Notes - Sprint Planning',
            content: `Sprint 23 Planning - October 10, 2025

Attendees: Dev team, Product Manager, QA Lead

Completed last sprint:
✓ User authentication refactor
✓ Payment gateway integration
✓ Mobile app bug fixes (12 issues)

This sprint priorities:
1. Implement notification system (8 story points)
2. Add export functionality (5 points)
3. Performance optimization (5 points)
4. Fix critical bugs from production (3 points)

Total capacity: 21 points (team agreed this is realistic)

Blockers:
- Waiting for design assets for notifications
- Need access to staging environment credentials

Action items:
- Sarah: Get design files by EOD
- Mike: Setup staging access for new team members
- Team: Complete story point estimation by Thursday`,
        },
        {
            title: 'Tech Debt Backlog',
            content: `Items that need addressing (prioritized):

HIGH PRIORITY:
- Refactor authentication service (currently 2000+ lines)
- Update deprecated dependencies (12 packages)
- Fix memory leak in background worker
- Add error logging to API endpoints

MEDIUM PRIORITY:
- Improve database query performance (3 slow queries)
- Consolidate duplicate code in utils folder
- Add TypeScript strict mode
- Implement proper caching strategy

LOW PRIORITY:
- Rename variables for better clarity
- Add JSDoc comments to complex functions
- Optimize images (reduce bundle size)
- Setup Storybook for component library

Schedule: Allocate 20% of sprint capacity to tech debt each sprint.`,
        },
    ],
    'Book Notes': [
        {
            title: 'Atomic Habits - James Clear',
            content: `Key Takeaways:

1. The Four Laws of Behavior Change:
   - Make it obvious (cue)
   - Make it attractive (craving)
   - Make it easy (response)
   - Make it satisfying (reward)

2. Habit Stacking: Link new habits to existing ones
   Example: After I pour my morning coffee, I will meditate for 2 minutes.

3. The 1% Rule: Small improvements compound over time
   Getting 1% better each day = 37x better in a year

4. Environment Design: Your surroundings shape your behavior
   - Make good habits easy and visible
   - Make bad habits difficult and invisible

5. Identity-based habits: "I'm the type of person who..."
   Focus on who you want to become, not what you want to achieve.

Favorite Quote: "You do not rise to the level of your goals. You fall to the level of your systems."

Action: Implement habit tracking system starting next week.`,
        },
        {
            title: 'Thinking, Fast and Slow - Daniel Kahneman',
            content: `Two Systems of Thinking:

System 1: Fast, automatic, intuitive
- Uses heuristics and shortcuts
- Prone to biases
- Operates below conscious awareness
- Requires minimal effort

System 2: Slow, deliberate, analytical
- Logical reasoning
- Requires conscious effort
- Can override System 1
- Limited capacity (gets tired)

Common Cognitive Biases:
1. Anchoring: First piece of info heavily influences decisions
2. Availability Heuristic: Overestimate likelihood of memorable events
3. Confirmation Bias: Seek info that confirms existing beliefs
4. Loss Aversion: Losses hurt more than equivalent gains feel good

Applications:
- Be aware of mental shortcuts when making important decisions
- Use checklists to engage System 2
- Sleep and rest to maintain System 2 capacity
- Question first impressions (System 1 reactions)

This book changed how I think about decision-making.`,
        },
    ],
    'Learning JavaScript': [
        {
            title: 'Closures and Scope',
            content: `Understanding Closures:

A closure is a function that has access to variables in its outer (enclosing) scope, even after the outer function has returned.

Example:
\`\`\`javascript
function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
\`\`\`

Why it works:
- Inner function maintains reference to outer function's scope
- count variable is "closed over"
- Each createCounter() call creates a new scope

Practical Uses:
1. Data privacy (private variables)
2. Factory functions
3. Event handlers with state
4. Module patterns

Common Gotcha:
Loop closures with var (use let instead or IIFE)

Practice: Build a simple module using closures for private state management.`,
        },
        {
            title: 'Async/Await Patterns',
            content: `Modern JavaScript Asynchronous Code:

Basic Pattern:
\`\`\`javascript
async function fetchUserData(userId) {
    try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch user:', error);
        throw error;
    }
}
\`\`\`

Multiple Parallel Requests:
\`\`\`javascript
const [users, posts, comments] = await Promise.all([
    fetchUsers(),
    fetchPosts(),
    fetchComments()
]);
\`\`\`

Sequential with Results:
\`\`\`javascript
const user = await fetchUser(id);
const posts = await fetchUserPosts(user.id);
const enrichedPosts = await enrichPostsWithComments(posts);
\`\`\`

Error Handling Best Practices:
- Always use try/catch with async/await
- Handle errors at appropriate levels
- Consider using Promise.allSettled() for partial failures
- Return meaningful error messages

Remember: async functions always return a Promise!`,
        },
        {
            title: 'Array Methods Cheat Sheet',
            content: `Essential Array Methods:

TRANSFORMATION:
- map(): Transform each element → new array
- filter(): Keep elements that pass test → new array
- reduce(): Reduce array to single value
- flatMap(): Map then flatten one level

SEARCH & TEST:
- find(): First element that matches
- findIndex(): Index of first match
- some(): At least one element passes test
- every(): All elements pass test
- includes(): Check if value exists

MUTATION (change original):
- push(): Add to end
- pop(): Remove from end
- shift(): Remove from start
- unshift(): Add to start
- splice(): Add/remove at any position
- sort(): Sort in place
- reverse(): Reverse in place

IMMUTABLE (return new array):
- concat(): Merge arrays
- slice(): Extract portion
- spread [...]: Copy or merge

Tips:
- Chain methods for readable code
- Most methods don't mutate (except explicitly mutating ones)
- Use reduce() for complex transformations

Practice daily with real problems!`,
        },
    ],
    'Recipe Collection': [
        {
            title: 'Perfect Chocolate Chip Cookies',
            content: `The Ultimate Chocolate Chip Cookie Recipe

Ingredients:
- 2 ¼ cups all-purpose flour
- 1 tsp baking soda
- 1 tsp salt
- 1 cup (2 sticks) butter, softened
- ¾ cup granulated sugar
- ¾ cup packed brown sugar
- 2 large eggs
- 2 tsp vanilla extract
- 2 cups chocolate chips

Instructions:
1. Preheat oven to 375°F (190°C)
2. Mix flour, baking soda, and salt in a bowl
3. Beat butter and both sugars until creamy
4. Add eggs and vanilla, beat well
5. Gradually blend in flour mixture
6. Stir in chocolate chips
7. Drop rounded tablespoons onto ungreased cookie sheets
8. Bake 9-11 minutes until golden brown
9. Cool on baking sheet for 2 minutes, then move to wire rack

Tips:
- Don't overmix the dough
- Chill dough for 30 min for thicker cookies
- Use quality chocolate chips
- Slightly underbake for chewy cookies

Notes: Family favorite! Mom's recipe. Makes about 5 dozen cookies.`,
        },
        {
            title: 'Quick Weeknight Pasta',
            content: `15-Minute Garlic Butter Pasta

Ingredients:
- 1 lb pasta (spaghetti or linguine)
- 6 cloves garlic, minced
- ½ cup butter
- ¼ cup olive oil
- Red pepper flakes (to taste)
- ½ cup fresh parsley, chopped
- ½ cup parmesan cheese, grated
- Salt and black pepper

Instructions:
1. Cook pasta according to package directions (save 1 cup pasta water)
2. While pasta cooks, melt butter with olive oil in large pan
3. Add garlic, cook until fragrant (1-2 min, don't burn!)
4. Add red pepper flakes
5. Drain pasta, add to pan with garlic butter
6. Toss with parsley and parmesan
7. Add pasta water if needed for consistency
8. Season with salt and pepper

Variations:
- Add grilled chicken or shrimp
- Throw in cherry tomatoes
- Use whole wheat pasta for healthier option
- Add spinach or arugula

Perfect for busy nights. Ready in 15 minutes!`,
        },
    ],
    'Travel Plans': [
        {
            title: 'Japan Trip 2026 - Planning',
            content: `Dream Trip to Japan - Initial Planning

Duration: 2 weeks (Spring 2026 for cherry blossoms)

Cities:
1. Tokyo (5 days)
   - Shibuya crossing, Senso-ji Temple
   - Akihabara, Harajuku
   - Day trip to Mount Fuji
   - Tokyo Skytree

2. Kyoto (4 days)
   - Fushimi Inari Shrine
   - Arashiyama Bamboo Grove
   - Traditional tea ceremony
   - Kinkaku-ji (Golden Pavilion)

3. Osaka (3 days)
   - Osaka Castle
   - Dotonbori food street
   - Day trip to Nara (deer park)

4. Hakone (2 days)
   - Hot springs (onsen)
   - Views of Mount Fuji

Budget Estimate:
- Flights: $1,200
- Accommodation: $1,400 (hotels/ryokan)
- JR Pass: $280
- Food: $700
- Activities: $500
- Total: ~$4,100

To Do:
- Apply for passport renewal (6 months validity required)
- Learn basic Japanese phrases
- Research best time for cherry blossoms
- Book flights 6 months in advance

Excited for this adventure!`,
        },
        {
            title: 'Weekend Getaway Ideas',
            content: `Nearby Destinations for Quick Escapes

Within 2-3 Hours:
1. Mountain Cabin Retreat
   - Hiking trails
   - Stargazing
   - Cozy fireplace
   - Cost: $150-200/night

2. Beach Town
   - Seafood restaurants
   - Sunset walks
   - Surfing lessons
   - Cost: $180-250/night

3. Wine Country
   - Vineyard tours and tastings
   - Farm-to-table dining
   - Scenic drives
   - Cost: $200-300/night

4. Historic City
   - Museums and galleries
   - Architecture tours
   - Local markets
   - Cost: $120-180/night

Best Times:
- Off-season = better prices
- Book mid-week for discounts
- Check for local festivals

Packing List:
□ Comfortable walking shoes
□ Camera
□ Reusable water bottle
□ Light jacket
□ Phone charger
□ Snacks for the drive

Make reservations at least 2 weeks ahead for popular spots.`,
        },
    ],
};

async function seed() {
    console.log('🌱 Starting database seeding...\n');

    try {
        // Clear existing data
        console.log('🧹 Clearing existing data...');
        await db.delete(notes);
        await db.delete(notebooks);
        console.log('✓ Cleared existing data\n');

        // Insert notebooks and their notes
        for (const notebookInfo of notebookData) {
            console.log(`📓 Creating notebook: "${notebookInfo.title}"`);
            
            const [notebook] = await db.insert(notebooks).values({
                title: notebookInfo.title,
                description: notebookInfo.description,
            }).returning();

            const notebookNotes = notesByNotebook[notebookInfo.title] || [];
            
            if (notebookNotes.length > 0) {
                console.log(`  ├─ Adding ${notebookNotes.length} notes...`);
                
                for (const note of notebookNotes) {
                    await db.insert(notes).values({
                        notebook_id: notebook.id,
                        title: note.title,
                        content: note.content,
                    });
                }
                
                console.log(`  ✓ Added ${notebookNotes.length} notes\n`);
            } else {
                console.log(`  ├─ No notes for this notebook\n`);
            }
        }

        console.log('✅ Seeding completed successfully!\n');
        console.log('📊 Summary:');
        console.log(`   Notebooks created: ${notebookData.length}`);
        
        const totalNotes = Object.values(notesByNotebook).reduce(
            (sum, notes) => sum + notes.length, 
            0
        );
        console.log(`   Notes created: ${totalNotes}`);
        
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    } finally {
        sqlite.close();
        console.log('\n👋 Database connection closed');
    }
}

// Run the seed function
seed();
