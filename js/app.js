// Day 8 Mobile Apps Master Portal & Wireframe Simulator Controller
document.addEventListener('DOMContentLoaded', () => {
    console.log('Day 8 Mobile Apps & Cross-Platform Portal Loaded');

    // Wireframe Screen Switcher Handler
    const wireframeScreen = document.getElementById('wireframe-screen');
    const navBtns = document.querySelectorAll('.nav-item-btn');

    const screens = {
        home: `
            <div style="margin-top: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
                    <div>
                        <span style="font-size: 0.75rem; color: #9ca3af;">Welcome Back</span>
                        <h3 style="font-weight: 700;">Alex Rivera 👋</h3>
                    </div>
                    <div style="width: 36px; height: 36px; background: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700;">AR</div>
                </div>

                <!-- Carbon Metric Card -->
                <div style="background: linear-gradient(135deg, #10b981 0%, #047857 100%); padding: 1.25rem; border-radius: 1rem; color: white; margin-bottom: 1.25rem;">
                    <span style="font-size: 0.8rem; opacity: 0.9;">Daily Footprint Saved</span>
                    <h2 style="font-size: 2.2rem; font-weight: 800; margin: 0.2rem 0;">4.2 kg <span style="font-size: 1rem; font-weight: 400;">CO₂e</span></h2>
                    <div style="font-size: 0.75rem; background: rgba(255,255,255,0.2); padding: 0.3rem 0.6rem; border-radius: 99px; width: fit-content;">🌱 18% better than weekly avg</div>
                </div>

                <h4 style="margin-bottom: 0.75rem;">Today's Micro-Habits</h4>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <div style="background: #1f2937; padding: 0.85rem; border-radius: 0.75rem; display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <span style="font-size: 1.4rem;">🚲</span>
                            <div>
                                <div style="font-weight: 600; font-size: 0.9rem;">Cycled to Office</div>
                                <div style="font-size: 0.75rem; color: #9ca3af;">-2.1 kg CO₂e saved</div>
                            </div>
                        </div>
                        <span style="color: #10b981; font-weight: 700;">✓ Done</span>
                    </div>

                    <div style="background: #1f2937; padding: 0.85rem; border-radius: 0.75rem; display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <span style="font-size: 1.4rem;">🥗</span>
                            <div>
                                <div style="font-weight: 600; font-size: 0.9rem;">Plant-Based Lunch</div>
                                <div style="font-size: 0.75rem; color: #9ca3af;">-1.4 kg CO₂e saved</div>
                            </div>
                        </div>
                        <span style="color: #10b981; font-weight: 700;">✓ Done</span>
                    </div>
                </div>
            </div>
        `,
        logger: `
            <div style="margin-top: 1rem;">
                <h3 style="font-weight: 700; margin-bottom: 0.25rem;">Log Activity 📝</h3>
                <p style="font-size: 0.8rem; color: #9ca3af; margin-bottom: 1.25rem;">Select carbon-saving activity type</p>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.25rem;">
                    <div style="background: #1f2937; border: 2px solid #10b981; padding: 1rem; border-radius: 0.75rem; text-align: center;">
                        <span style="font-size: 2rem;">🚴</span>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 0.5rem;">Commute</div>
                    </div>
                    <div style="background: #1f2937; padding: 1rem; border-radius: 0.75rem; text-align: center;">
                        <span style="font-size: 2rem;">💡</span>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 0.5rem;">Energy</div>
                    </div>
                    <div style="background: #1f2937; padding: 1rem; border-radius: 0.75rem; text-align: center;">
                        <span style="font-size: 2rem;">🥦</span>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 0.5rem;">Meal</div>
                    </div>
                    <div style="background: #1f2937; padding: 1rem; border-radius: 0.75rem; text-align: center;">
                        <span style="font-size: 2rem;">♻️</span>
                        <div style="font-size: 0.85rem; font-weight: 600; margin-top: 0.5rem;">Recycle</div>
                    </div>
                </div>

                <div style="background: #1f2937; padding: 1rem; border-radius: 0.75rem;">
                    <label style="font-size: 0.8rem; color: #9ca3af;">Distance (km)</label>
                    <input type="number" value="8.5" style="width: 100%; padding: 0.6rem; background: #111827; border: 1px solid #374151; color: white; border-radius: 0.5rem; margin-top: 0.4rem;">
                    <button style="width: 100%; margin-top: 1rem; padding: 0.75rem; background: #10b981; color: white; border: none; border-radius: 0.5rem; font-weight: 700; cursor: pointer;">Calculate & Save Activity</button>
                </div>
            </div>
        `,
        analytics: `
            <div style="margin-top: 1rem;">
                <h3 style="font-weight: 700; margin-bottom: 0.25rem;">Impact Analytics 📊</h3>
                <p style="font-size: 0.8rem; color: #9ca3af; margin-bottom: 1.25rem;">Monthly carbon reduction trends</p>

                <div style="background: #1f2937; padding: 1rem; border-radius: 0.75rem; margin-bottom: 1rem;">
                    <div style="font-size: 0.8rem; color: #9ca3af;">July Total Reduction</div>
                    <div style="font-size: 1.8rem; font-weight: 800; color: #10b981;">124.8 kg CO₂e</div>
                    <!-- Chart Graphic Representation -->
                    <div style="display: flex; align-items: flex-end; gap: 8px; height: 100px; margin-top: 1rem;">
                        <div style="height: 40%; flex: 1; background: #374151; border-radius: 4px;"></div>
                        <div style="height: 60%; flex: 1; background: #374151; border-radius: 4px;"></div>
                        <div style="height: 50%; flex: 1; background: #374151; border-radius: 4px;"></div>
                        <div style="height: 80%; flex: 1; background: #374151; border-radius: 4px;"></div>
                        <div style="height: 100%; flex: 1; background: #10b981; border-radius: 4px;"></div>
                    </div>
                </div>

                <div style="background: #1f2937; padding: 1rem; border-radius: 0.75rem; display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 2.5rem;">🏆</div>
                    <div>
                        <div style="font-weight: 700;">Eco Warrior Badge</div>
                        <div style="font-size: 0.75rem; color: #9ca3af;">Unlocked by saving >100kg CO₂e</div>
                    </div>
                </div>
            </div>
        `
    };

    if (wireframeScreen && navBtns.length > 0) {
        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const target = btn.getAttribute('data-target');
                if (screens[target]) {
                    wireframeScreen.innerHTML = screens[target];
                }
            });
        });
    }
});
