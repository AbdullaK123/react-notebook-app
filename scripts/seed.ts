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
// Content is in TipTap HTML format
const notesByNotebook: Record<string, Array<{ title: string; content: string }>> = {
    'Personal Journal': [
        {
            title: 'Monday Morning Reflections',
            content: `<p>Started the week with a refreshing morning walk. The weather was perfect - crisp air and clear skies. Been thinking a lot about work-life balance lately. Need to make more time for hobbies and personal projects.</p><h2>Goals for this week</h2><ul><li><p>Finish reading current book</p></li><li><p>Exercise at least 3 times</p></li><li><p>Call mom and dad</p></li><li><p>Work on side project for 5 hours</p></li></ul><p>Grateful for good health and supportive friends. ❤️</p>`,
        },
        {
            title: 'Thoughts on Productivity',
            content: `<p>Realized today that my <strong>most productive hours</strong> are between 9 AM and 12 PM. After lunch, my focus tends to drift. Maybe I should restructure my day to tackle the hardest tasks in the morning.</p><h3>Tips that have been working</h3><ol><li><p>Turn off notifications during deep work</p></li><li><p>Use the Pomodoro technique (25 min work, 5 min break)</p></li><li><p>Keep a clean, organized workspace</p></li><li><p>Start with the most important task</p></li></ol><blockquote><p>Tomorrow I'll try starting with my most challenging task right away.</p></blockquote>`,
        },
        {
            title: 'Weekend Plans',
            content: `<p>Thinking about making this weekend special. Maybe a hike in the mountains or visiting that new museum downtown.</p><h3>Options</h3><ul><li><p>Mountain trail hike (weather permitting) 🏔️</p></li><li><p>Art museum exhibition 🎨</p></li><li><p>Brunch with friends 🥞</p></li><li><p>Farmer's market in the morning 🥬</p></li></ul><p>Leaning towards the hike if the weather is nice. Need some time in nature.</p>`,
        },
    ],
    'Work Projects': [
        {
            title: 'Q4 Goals and Objectives',
            content: `<h1>Key focus areas for the quarter</h1><h2>1. Complete migration to new database system</h2><ul><li><p><strong>Timeline:</strong> By mid-November</p></li><li><p><strong>Team:</strong> Backend team + DBA</p></li><li><p><strong>Risk:</strong> Data integrity during migration</p></li></ul><h2>2. Launch customer portal v2.0</h2><ul><li><p><strong>New features:</strong> Dashboard, analytics, real-time updates</p></li><li><p><strong>Timeline:</strong> End of December</p></li><li><p><strong>Dependencies:</strong> API v3 completion</p></li></ul><h2>3. Improve test coverage to 85%</h2><ul><li><p><strong>Current:</strong> 67%</p></li><li><p>Focus on critical paths first</p></li><li><p>Setup automated testing in CI/CD</p></li></ul><h2>4. Documentation overhaul</h2><ul><li><p>Update API docs</p></li><li><p>Create onboarding guides</p></li><li><p>Video tutorials for common tasks</p></li></ul><blockquote><p>Next steps: Schedule kick-off meetings with each team lead.</p></blockquote>`,
        },
        {
            title: 'Meeting Notes - Sprint Planning',
            content: `<h1>Sprint 23 Planning - October 10, 2025</h1><p><strong>Attendees:</strong> Dev team, Product Manager, QA Lead</p><h2>Completed last sprint</h2><ul><li><p>✓ User authentication refactor</p></li><li><p>✓ Payment gateway integration</p></li><li><p>✓ Mobile app bug fixes (12 issues)</p></li></ul><h2>This sprint priorities</h2><ol><li><p>Implement notification system (8 story points)</p></li><li><p>Add export functionality (5 points)</p></li><li><p>Performance optimization (5 points)</p></li><li><p>Fix critical bugs from production (3 points)</p></li></ol><p><strong>Total capacity:</strong> 21 points (team agreed this is realistic)</p><h3>Blockers</h3><ul><li><p>Waiting for design assets for notifications</p></li><li><p>Need access to staging environment credentials</p></li></ul><h3>Action items</h3><ul><li><p>Sarah: Get design files by EOD</p></li><li><p>Mike: Setup staging access for new team members</p></li><li><p>Team: Complete story point estimation by Thursday</p></li></ul>`,
        },
        {
            title: 'Tech Debt Backlog',
            content: `<h1>Items that need addressing (prioritized)</h1><h2>HIGH PRIORITY 🔴</h2><ul><li><p>Refactor authentication service (currently 2000+ lines)</p></li><li><p>Update deprecated dependencies (12 packages)</p></li><li><p>Fix memory leak in background worker</p></li><li><p>Add error logging to API endpoints</p></li></ul><h2>MEDIUM PRIORITY 🟡</h2><ul><li><p>Improve database query performance (3 slow queries)</p></li><li><p>Consolidate duplicate code in utils folder</p></li><li><p>Add TypeScript strict mode</p></li><li><p>Implement proper caching strategy</p></li></ul><h2>LOW PRIORITY 🟢</h2><ul><li><p>Rename variables for better clarity</p></li><li><p>Add JSDoc comments to complex functions</p></li><li><p>Optimize images (reduce bundle size)</p></li><li><p>Setup Storybook for component library</p></li></ul><blockquote><p>Schedule: Allocate 20% of sprint capacity to tech debt each sprint.</p></blockquote>`,
        },
    ],
    'Book Notes': [
        {
            title: 'Atomic Habits - James Clear',
            content: `<h1>Key Takeaways</h1><h2>1. The Four Laws of Behavior Change</h2><ul><li><p><strong>Make it obvious</strong> (cue)</p></li><li><p><strong>Make it attractive</strong> (craving)</p></li><li><p><strong>Make it easy</strong> (response)</p></li><li><p><strong>Make it satisfying</strong> (reward)</p></li></ul><h2>2. Habit Stacking</h2><p>Link new habits to existing ones</p><blockquote><p>Example: After I pour my morning coffee, I will meditate for 2 minutes.</p></blockquote><h2>3. The 1% Rule</h2><p>Small improvements compound over time</p><p>Getting <strong>1% better each day</strong> = 37x better in a year 📈</p><h2>4. Environment Design</h2><p>Your surroundings shape your behavior</p><ul><li><p>Make good habits easy and visible</p></li><li><p>Make bad habits difficult and invisible</p></li></ul><h2>5. Identity-based habits</h2><p>"I'm the type of person who..."</p><p>Focus on <em>who you want to become</em>, not what you want to achieve.</p><h3>Favorite Quote</h3><blockquote><p>"You do not rise to the level of your goals. You fall to the level of your systems."</p></blockquote><p><strong>Action:</strong> Implement habit tracking system starting next week.</p>`,
        },
        {
            title: 'Thinking, Fast and Slow - Daniel Kahneman',
            content: `<h1>Two Systems of Thinking</h1><h2>System 1: Fast, automatic, intuitive ⚡</h2><ul><li><p>Uses heuristics and shortcuts</p></li><li><p>Prone to biases</p></li><li><p>Operates below conscious awareness</p></li><li><p>Requires minimal effort</p></li></ul><h2>System 2: Slow, deliberate, analytical 🧠</h2><ul><li><p>Logical reasoning</p></li><li><p>Requires conscious effort</p></li><li><p>Can override System 1</p></li><li><p>Limited capacity (gets tired)</p></li></ul><h2>Common Cognitive Biases</h2><ol><li><p><strong>Anchoring:</strong> First piece of info heavily influences decisions</p></li><li><p><strong>Availability Heuristic:</strong> Overestimate likelihood of memorable events</p></li><li><p><strong>Confirmation Bias:</strong> Seek info that confirms existing beliefs</p></li><li><p><strong>Loss Aversion:</strong> Losses hurt more than equivalent gains feel good</p></li></ol><h2>Applications</h2><ul><li><p>Be aware of mental shortcuts when making important decisions</p></li><li><p>Use checklists to engage System 2</p></li><li><p>Sleep and rest to maintain System 2 capacity</p></li><li><p>Question first impressions (System 1 reactions)</p></li></ul><blockquote><p>This book changed how I think about decision-making.</p></blockquote>`,
        },
    ],
    'Learning JavaScript': [
        {
            title: 'Closures and Scope',
            content: `<h1>Understanding Closures</h1><p>A closure is a function that has access to variables in its outer (enclosing) scope, even after the outer function has returned.</p><h2>Example</h2><pre><code class="language-javascript">function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3</code></pre><h2>Why it works</h2><ul><li><p>Inner function maintains reference to outer function's scope</p></li><li><p><code>count</code> variable is "closed over"</p></li><li><p>Each <code>createCounter()</code> call creates a new scope</p></li></ul><h2>Practical Uses</h2><ol><li><p>Data privacy (private variables)</p></li><li><p>Factory functions</p></li><li><p>Event handlers with state</p></li><li><p>Module patterns</p></li></ol><h3>Common Gotcha</h3><p>Loop closures with <code>var</code> (use <code>let</code> instead or IIFE)</p><blockquote><p>Practice: Build a simple module using closures for private state management.</p></blockquote>`,
        },
        {
            title: 'Async/Await Patterns',
            content: `<h1>Modern JavaScript Asynchronous Code</h1><h2>Basic Pattern</h2><pre><code class="language-javascript">async function fetchUserData(userId) {
    try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch user:', error);
        throw error;
    }
}</code></pre><h2>Multiple Parallel Requests</h2><pre><code class="language-javascript">const [users, posts, comments] = await Promise.all([
    fetchUsers(),
    fetchPosts(),
    fetchComments()
]);</code></pre><h2>Sequential with Results</h2><pre><code class="language-javascript">const user = await fetchUser(id);
const posts = await fetchUserPosts(user.id);
const enrichedPosts = await enrichPostsWithComments(posts);</code></pre><h2>Error Handling Best Practices</h2><ul><li><p>Always use try/catch with async/await</p></li><li><p>Handle errors at appropriate levels</p></li><li><p>Consider using <code>Promise.allSettled()</code> for partial failures</p></li><li><p>Return meaningful error messages</p></li></ul><blockquote><p>Remember: async functions always return a Promise!</p></blockquote>`,
        },
        {
            title: 'Array Methods Cheat Sheet',
            content: `<h1>Essential Array Methods</h1><h2>TRANSFORMATION</h2><ul><li><p><code>map()</code>: Transform each element → new array</p></li><li><p><code>filter()</code>: Keep elements that pass test → new array</p></li><li><p><code>reduce()</code>: Reduce array to single value</p></li><li><p><code>flatMap()</code>: Map then flatten one level</p></li></ul><h2>SEARCH &amp; TEST</h2><ul><li><p><code>find()</code>: First element that matches</p></li><li><p><code>findIndex()</code>: Index of first match</p></li><li><p><code>some()</code>: At least one element passes test</p></li><li><p><code>every()</code>: All elements pass test</p></li><li><p><code>includes()</code>: Check if value exists</p></li></ul><h2>MUTATION (change original)</h2><ul><li><p><code>push()</code>: Add to end</p></li><li><p><code>pop()</code>: Remove from end</p></li><li><p><code>shift()</code>: Remove from start</p></li><li><p><code>unshift()</code>: Add to start</p></li><li><p><code>splice()</code>: Add/remove at any position</p></li><li><p><code>sort()</code>: Sort in place</p></li><li><p><code>reverse()</code>: Reverse in place</p></li></ul><h2>IMMUTABLE (return new array)</h2><ul><li><p><code>concat()</code>: Merge arrays</p></li><li><p><code>slice()</code>: Extract portion</p></li><li><p><code>[...]</code> spread: Copy or merge</p></li></ul><h3>Tips</h3><ul><li><p>Chain methods for readable code</p></li><li><p>Most methods don't mutate (except explicitly mutating ones)</p></li><li><p>Use <code>reduce()</code> for complex transformations</p></li></ul><blockquote><p>Practice daily with real problems! 💪</p></blockquote>
`,
        },
    ],
    'Recipe Collection': [
        {
            title: 'Perfect Chocolate Chip Cookies',
            content: `<h1>The Ultimate Chocolate Chip Cookie Recipe 🍪</h1><h2>Ingredients</h2><ul><li><p>2 ¼ cups all-purpose flour</p></li><li><p>1 tsp baking soda</p></li><li><p>1 tsp salt</p></li><li><p>1 cup (2 sticks) butter, softened</p></li><li><p>¾ cup granulated sugar</p></li><li><p>¾ cup packed brown sugar</p></li><li><p>2 large eggs</p></li><li><p>2 tsp vanilla extract</p></li><li><p>2 cups chocolate chips</p></li></ul><h2>Instructions</h2><ol><li><p>Preheat oven to 375°F (190°C)</p></li><li><p>Mix flour, baking soda, and salt in a bowl</p></li><li><p>Beat butter and both sugars until creamy</p></li><li><p>Add eggs and vanilla, beat well</p></li><li><p>Gradually blend in flour mixture</p></li><li><p>Stir in chocolate chips</p></li><li><p>Drop rounded tablespoons onto ungreased cookie sheets</p></li><li><p>Bake 9-11 minutes until golden brown</p></li><li><p>Cool on baking sheet for 2 minutes, then move to wire rack</p></li></ol><h3>Tips</h3><ul><li><p>Don't overmix the dough</p></li><li><p>Chill dough for 30 min for thicker cookies</p></li><li><p>Use quality chocolate chips</p></li><li><p>Slightly underbake for chewy cookies</p></li></ul><blockquote><p>Notes: Family favorite! Mom's recipe. Makes about 5 dozen cookies.</p></blockquote>`,
        },
        {
            title: 'Quick Weeknight Pasta',
            content: `<h1>15-Minute Garlic Butter Pasta 🍝</h1><h2>Ingredients</h2><ul><li><p>1 lb pasta (spaghetti or linguine)</p></li><li><p>6 cloves garlic, minced</p></li><li><p>½ cup butter</p></li><li><p>¼ cup olive oil</p></li><li><p>Red pepper flakes (to taste)</p></li><li><p>½ cup fresh parsley, chopped</p></li><li><p>½ cup parmesan cheese, grated</p></li><li><p>Salt and black pepper</p></li></ul><h2>Instructions</h2><ol><li><p>Cook pasta according to package directions (save 1 cup pasta water)</p></li><li><p>While pasta cooks, melt butter with olive oil in large pan</p></li><li><p>Add garlic, cook until fragrant (1-2 min, don't burn!)</p></li><li><p>Add red pepper flakes</p></li><li><p>Drain pasta, add to pan with garlic butter</p></li><li><p>Toss with parsley and parmesan</p></li><li><p>Add pasta water if needed for consistency</p></li><li><p>Season with salt and pepper</p></li></ol><h3>Variations</h3><ul><li><p>Add grilled chicken or shrimp 🍤</p></li><li><p>Throw in cherry tomatoes 🍅</p></li><li><p>Use whole wheat pasta for healthier option</p></li><li><p>Add spinach or arugula</p></li></ul><blockquote><p>Perfect for busy nights. Ready in 15 minutes!</p></blockquote>`,
        },
    ],
    'Travel Plans': [
        {
            title: 'Japan Trip 2026 - Planning',
            content: `<h1>Dream Trip to Japan 🇯🇵 - Initial Planning</h1><p><strong>Duration:</strong> 2 weeks (Spring 2026 for cherry blossoms 🌸)</p><h2>Cities</h2><h3>1. Tokyo (5 days)</h3><ul><li><p>Shibuya crossing, Senso-ji Temple</p></li><li><p>Akihabara, Harajuku</p></li><li><p>Day trip to Mount Fuji 🗻</p></li><li><p>Tokyo Skytree</p></li></ul><h3>2. Kyoto (4 days)</h3><ul><li><p>Fushimi Inari Shrine ⛩️</p></li><li><p>Arashiyama Bamboo Grove 🎋</p></li><li><p>Traditional tea ceremony 🍵</p></li><li><p>Kinkaku-ji (Golden Pavilion)</p></li></ul><h3>3. Osaka (3 days)</h3><ul><li><p>Osaka Castle 🏯</p></li><li><p>Dotonbori food street</p></li><li><p>Day trip to Nara (deer park 🦌)</p></li></ul><h3>4. Hakone (2 days)</h3><ul><li><p>Hot springs (onsen) ♨️</p></li><li><p>Views of Mount Fuji</p></li></ul><h2>Budget Estimate</h2><ul><li><p>Flights: $1,200</p></li><li><p>Accommodation: $1,400 (hotels/ryokan)</p></li><li><p>JR Pass: $280</p></li><li><p>Food: $700</p></li><li><p>Activities: $500</p></li><li><p><strong>Total: ~$4,100</strong></p></li></ul><h2>To Do</h2><ul><li><p>Apply for passport renewal (6 months validity required)</p></li><li><p>Learn basic Japanese phrases</p></li><li><p>Research best time for cherry blossoms</p></li><li><p>Book flights 6 months in advance</p></li></ul><blockquote><p>Excited for this adventure! ✈️</p></blockquote>`,
        },
        {
            title: 'Weekend Getaway Ideas',
            content: `<h1>Nearby Destinations for Quick Escapes</h1><h2>Within 2-3 Hours</h2><h3>1. Mountain Cabin Retreat 🏔️</h3><ul><li><p>Hiking trails</p></li><li><p>Stargazing ⭐</p></li><li><p>Cozy fireplace 🔥</p></li><li><p><strong>Cost:</strong> $150-200/night</p></li></ul><h3>2. Beach Town 🏖️</h3><ul><li><p>Seafood restaurants</p></li><li><p>Sunset walks</p></li><li><p>Surfing lessons 🏄</p></li><li><p><strong>Cost:</strong> $180-250/night</p></li></ul><h3>3. Wine Country 🍷</h3><ul><li><p>Vineyard tours and tastings</p></li><li><p>Farm-to-table dining</p></li><li><p>Scenic drives</p></li><li><p><strong>Cost:</strong> $200-300/night</p></li></ul><h3>4. Historic City 🏛️</h3><ul><li><p>Museums and galleries</p></li><li><p>Architecture tours</p></li><li><p>Local markets</p></li><li><p><strong>Cost:</strong> $120-180/night</p></li></ul><h2>Best Times</h2><ul><li><p>Off-season = better prices 💰</p></li><li><p>Book mid-week for discounts</p></li><li><p>Check for local festivals</p></li></ul><h2>Packing List</h2><ul><li><p>☐ Comfortable walking shoes</p></li><li><p>☐ Camera 📷</p></li><li><p>☐ Reusable water bottle</p></li><li><p>☐ Light jacket</p></li><li><p>☐ Phone charger 🔌</p></li><li><p>☐ Snacks for the drive</p></li></ul><blockquote><p>Make reservations at least 2 weeks ahead for popular spots.</p></blockquote>`,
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
