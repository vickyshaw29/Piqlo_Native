# Piqlo Mobile (v2)

Premium menswear brand app. React Native 0.85.2, TypeScript strict, New Architecture, iOS + Android. 100K+ users target. Backend live at https://api.piqlo.in — never modify from mobile repo.

Reference feel: SSENSE, Burberry, Farfetch, Grailed (anchor refs from Mobbin Premium). See `../Piqlo_v2_Design/` for the canonical design system source of truth.

## STEP 0 — READ FIRST (every task, no exceptions)
1. CLAUDE.md in project root
2. ../Piqlo_v2_Design/00_README.md and the four numbered docs there
3. src/theme/index.ts
4. README.md in the directory being edited
5. The file being modified, end to end

## Stack (locked to latest stable, regenerated via @react-native-community/cli)
React Native 0.85.2 + New Arch + Hermes. React 19.2.3. React Navigation 7. TanStack Query v5. Zustand + MMKV. Reanimated v4 + Worklets + Gesture Handler. FlashList v2. @d11/react-native-fast-image. @gorhom/bottom-sheet. phosphor-react-native. react-hook-form + zod. react-native-razorpay. @react-native-firebase/auth. Sentry. Keychain for secrets.

Bundle id: `in.piqlo` (iOS + Android). Kotlin source declares `package \`in\`.piqlo` because `in` is a reserved word.

## Hard rules
- Native folders (`ios/`, `android/`) are produced exclusively by `npx @react-native-community/cli@latest init` plus the documented rename pass. Never hand-write a Podfile, AppDelegate, Info.plist, settings.gradle, MainActivity, MainApplication, project.pbxproj, AndroidManifest, or any other native template file.
- No hex outside `src/theme/palette.ts`
- No inline styles, always StyleSheet.create
- No file over 300 lines
- No emoji anywhere (code, comments, commits, UI, docs)
- No `any` type
- No default exports for components (only `App.tsx` and config files exempted)
- No magic numbers
- No FlatList, no RN Image, no AsyncStorage, no vector-icons
- No console.log, no TODO, no FIXME in committed code
- No -- (double hyphens) in any generated text
- Every Pressable: AnimatedPressable + withSpring(0.97, spring.press) + haptic
- Every screen: wrapped in Screen primitive
- Every list: FlashList with estimatedItemSize
- Every image: FastImage via the Image atom
- Every mutation: optimistic update with rollback
- Every form: react-hook-form + zod
- Every async boundary: ErrorBoundary + Skeleton
- Every interactive element: accessibilityLabel + accessibilityRole
- No spinners, skeletons only

## Git — Claude does not commit
- Never run git add, git commit, git push, git merge, git rebase, git reset, git checkout, git stash, git tag, or any state-changing git command
- Read-only git is allowed: git status, git diff, git log, git branch (list), git show
- Never create, rename, or delete branches
- Never modify .gitignore without explicit user request
- Before any destructive file operation (delete, overwrite many files, large refactor), stop and tell the user to commit current state first
- After completing work, surface a clear summary of what changed so the user can review and commit
- Never suggest commit messages unless the user asks

## Workflow
1. Read the design docs in ../Piqlo_v2_Design/ for the relevant section
2. Write numbered plan, get confirmation before touching files
3. One logical change at a time, report what changed in plain language
4. Run `npm run validate` (typecheck + lint + test) before declaring done
5. User reviews and commits

## Code style
- Named exports only, TypeScript Props interface co-located
- Explicit return types on exported functions
- No comments — if code needs explaining, rename or refactor
- Return complete files, never diffs
- Production-ready only, no stubs or placeholders
- Path alias `@/*` resolves to `src/*` (configured in tsconfig + babel + eslint)

## When stuck
- Ambiguous requirement → stop and ask
- Library can't do it → surface before workaround
- Design decision not in `../Piqlo_v2_Design/` → propose addition, don't hardcode
- File approaching 300 lines → split before adding more

## User preferences
- Never use double hyphens in any writing
- Natural tone in user-facing strings, no robotic phrasing
- Clean production-ready code, minimal dependencies
- Precise, direct, concise responses

Important: Follow atomic design principles and no files can exceed 300 lines of code.
