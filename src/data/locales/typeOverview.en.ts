import type { MBTIType, TypeOverview } from '../types';

export const typeOverviewEn = {
  ENFJ: {
    traits: [
      { title: 'You notice who has gone quiet', description: 'At dinner, you might keep an ear on the friend who started a story but never got to finish it.' },
      { title: 'The reason matters to you', description: 'Before joining a neighborhood cleanup, you might want to hear how the park is used and what neighbors hope will change.' },
      { title: 'You think in terms of the whole group', description: 'When friends plan a trip, you might picture how the early risers and the late sleepers will share the same weekend.' },
      { title: 'Ideas feel real when you share them', description: 'You might talk through your idea for a book swap over coffee before you sit down to sketch out the details.' },
    ],
    strengths: [
      { title: 'Bringing people back into the discussion', description: 'If someone gets talked over at a planning meeting, you can hand the floor back to them by asking how their idea would work.' },
      { title: 'Making encouragement specific', description: 'After a friend rehearses a talk, you can point to the story that made their message click so they know what to keep.' },
      { title: 'Finding what both sides want', description: 'When two volunteers disagree on check-in, you can name their shared goal of shorter lines and propose a separate desk for questions.' },
      { title: 'Giving people a way to pitch in', description: 'At a fundraiser, you can turn a general request for help into clear roles and match the friend who loves taking photos with the publicity team.' },
    ],
    weaknesses: [
      { title: 'Saying yes on a full week', description: 'When a coworker asks for help, you might offer to take over even though your own deadline is close. Offer a 20-minute review instead of owning the whole task.' },
      { title: 'Trying to fix the mood', description: 'If a friend seems down, you might spend the evening trying to cheer them up. Ask whether they want company, advice, or some time alone before stepping in.' },
      { title: 'Taking one comment to heart', description: 'A note about a confusing slide might stick with you longer than the rest of the feedback. Ask which part lost the reader and revise that part first.' },
      { title: 'Letting disagreement stay polite but vague', description: 'A committee may leave a meeting without resolving who pays for supplies because no one wanted to spoil the mood. Name the open question and give each person a turn to propose an answer.' },
    ],
  },
  INTJ: {
    traits: [
      { title: 'You picture where a choice leads', description: 'When looking for an apartment, you might picture an ordinary winter commute rather than judge the place by a sunny Saturday viewing.' },
      { title: 'You like figuring things out alone first', description: 'Before asking for help with a new app, you might spend a quiet half hour learning how its parts fit together.' },
      { title: 'You spot systems in daily life', description: 'A cluttered entryway might make you wonder where the bags and keys naturally end up, rather than just where they should go.' },
      { title: 'You prefer a good stretch of focus', description: 'You might save a tricky home-budget question for an uninterrupted evening instead of dipping into it between errands.' },
    ],
    strengths: [
      { title: 'Working backward from a goal', description: 'For a move next month, you can work back from key handover and see why booking the van needs to happen before sorting every box.' },
      { title: 'Finding the bottleneck', description: 'If a morning routine keeps running late, you can trace the delays to one shared bathroom slot and stagger it instead of rushing everyone.' },
      { title: 'Making trade-offs clear', description: 'When friends compare laptops, you can separate what they need every day from nice extras so a flashy feature does not drive the purchase.' },
      { title: 'Teaching yourself the hard bit', description: 'When a spreadsheet formula keeps breaking, you can build a tiny example and use it to understand the rule instead of copying another formula at random.' },
    ],
    weaknesses: [
      { title: 'Polishing before anyone sees it', description: 'A club proposal might stay in your drafts while you refine details nobody has asked for. Share a one-page version with one reviewer before making slides.' },
      { title: 'Giving a verdict without the context', description: 'Calling a suggested route impractical can sound dismissive if nobody knows you checked the Sunday timetable. Show the missing connection and offer one alternative.' },
      { title: 'Holding on to the better plan', description: 'You might keep defending an itinerary after the main stop closes. Set a trigger in advance: if that stop is unavailable, let the group pick between two backups.' },
      { title: 'Expecting the same pace', description: 'A teammate may need more time to learn a tool you picked up on your own. Agree on what they should be able to do this week and share one worked example.' },
    ],
  },
  INTP: {
    traits: [
      { title: 'You want to know why it works', description: 'If a bread recipe says to rest the dough, you might look up what happens during that pause before deciding whether to skip it.' },
      { title: 'Loose definitions catch your ear', description: 'When friends say a restaurant is good value, you might wonder whether they mean big portions, better food, or a low bill.' },
      { title: 'You enjoy following a tangent', description: 'A question about bus fares might send you reading about how different cities decide when a transfer is free.' },
      { title: 'You leave room to change your mind', description: 'You might hold off on choosing a favorite theory about a TV mystery until you see how it handles the clues that do not fit.' },
    ],
    strengths: [
      { title: 'Finding the assumption underneath', description: 'When a carpool keeps leaving late, you can spot that some people read 8:00 as arrival time and others read it as departure time.' },
      { title: 'Coming up with ways to check', description: 'If a houseplant wilts, you can compare where the same kind of plant is thriving and change just the light or the watering to see what helps.' },
      { title: 'Making a simple model', description: 'You can sketch how shared expenses flow between roommates and show why reimbursing one person twice throws off the whole split.' },
      { title: 'Following a claim to its source', description: 'Before your club changes its booking policy based on a forwarded message, you can find the original venue notice and check which dates it actually covers.' },
    ],
    weaknesses: [
      { title: 'Researching past the point of usefulness', description: 'You might compare headphones long after two models meet your needs. Set a price ceiling and two must-haves, then choose by Friday.' },
      { title: 'Skipping the middle of the explanation', description: 'A friend learning a board game may miss how you got from the rule to your move. Walk through one turn out loud before introducing exceptions.' },
      { title: 'Losing track of recurring chores', description: 'An interesting side project can make a routine filter change easy to forget. Set a recurring reminder that names the filter and where the spare is kept.' },
      { title: 'Leaving a useful draft unfinished', description: 'Once the puzzle in a club guide is solved, formatting and sharing it might feel less compelling. Book a short handoff session and send the usable version before adding extras.' },
    ],
  },
  ENTJ: {
    traits: [
      { title: 'You want to know what success looks like', description: 'At the start of a fundraiser, you might ask whether the goal is to cover costs or bring in enough for next season too.' },
      { title: 'A difficult goal can draw you in', description: 'If a team has only two weeks to put on an event, you might find the tight turnaround more engaging than a task with no real deadline.' },
      { title: 'You prefer a decision to another loop', description: 'After a group chat cycles through the same three dinner options, you might be ready to pick one and make a reservation.' },
      { title: 'You notice where effort goes to waste', description: 'If two people keep entering the same sign-up data, you might wonder why the group needs both copies.' },
    ],
    strengths: [
      { title: 'Turning a big goal into steps', description: 'For a charity sale, you can separate the venue, donations, and publicity into work that different people can start at the same time.' },
      { title: 'Settling a trade-off when time is short', description: 'When a speaker cancels on the morning of an event, you can choose a shorter Q&A over a rushed replacement and give the host a revised schedule.' },
      { title: 'Making responsibility clear', description: 'When everyone assumes someone else has the keys, you can assign one pickup and one backup so the doors actually open on time.' },
      { title: 'Planning for the next round', description: 'If a monthly meetup keeps outgrowing its room, you can compare venue costs and turnout across several dates before switching locations.' },
    ],
    weaknesses: [
      { title: 'Deciding before the quiet voices weigh in', description: 'A fast vote might miss that the person doing setup cannot arrive early. Ask the people who will carry out the plan what would make it unworkable before you decide.' },
      { title: 'Making feedback sound like a verdict', description: 'Telling a teammate their update was vague can leave them unsure what to change. Point to one missing detail, such as the delivery date, and show where to add it.' },
      { title: 'Treating every spare hour as available', description: 'A busy week can tempt you to use Sunday to catch up again. Block one evening with no project work and choose which task will wait until Monday.' },
      { title: 'Sticking with a target after costs change', description: 'You might push to keep a full event schedule after several volunteers drop out. Agree on a minimum crew size and cut one activity if you fall below it.' },
    ],
  },
  ENTP: {
    traits: [
      { title: 'You like trying the opposite case', description: 'If everyone agrees game night needs more rules, your first thought might be to ask what would happen with fewer.' },
      { title: 'Talking helps you test ideas', description: 'You might pitch three possible endings for a story over lunch just to hear where a friend starts poking holes.' },
      { title: 'Unexpected comparisons appeal to you', description: 'A jammed return desk might remind you of a drive-through and make you wonder what the two queues have in common.' },
      { title: 'A change of plan can be interesting', description: 'When a museum is closed, you might take the unfamiliar route home just to see what is on that side of town.' },
    ],
    strengths: [
      { title: 'Finding an option nobody put on the table', description: 'When a club is stuck choosing between a free event and selling tickets, you can suggest a free main session with a paid workshop afterward.' },
      { title: 'Stress-testing an idea early', description: 'Before a group orders shirts, you can ask what happens if half the sizes sell out and suggest taking preorders instead.' },
      { title: 'Borrowing a useful idea from elsewhere', description: 'You can adapt the way a café calls out orders to organize pickups at a busy school book sale.' },
      { title: 'Rebuilding a pitch on the spot', description: 'If people tune out during a software demo, you can drop the feature list and show how to complete the task they do every morning.' },
    ],
    weaknesses: [
      { title: 'Debating when someone wants to be heard', description: 'A friend sharing a frustrating commute may not want a defense of the transit system. Ask whether they want to vent or talk through options.' },
      { title: 'Swapping ideas before testing one', description: 'A new menu design can distract you before anyone has tried the first version. Let two people order from the current layout before you start another draft.' },
      { title: 'Leaving the fine print for later', description: 'The headline for a club event might be ready while the room number and accessibility details are still missing. Check the announcement against a short list before posting.' },
      { title: 'Reopening a settled choice', description: 'A clever alternative can pull the group back into discussion after invitations are already drafted. Revisit only if something material has changed, like the price or room capacity.' },
    ],
  },
  ENFP: {
    traits: [
      { title: 'You want to know a little more', description: 'When a friend mentions a hobby you have never tried, you might go from asking how it works to seeing if you can tag along next time.' },
      { title: 'One idea leads to another', description: 'While friends are picking a place for lunch, you might picture turning it into a walk with a few stops at neighborhood shops.' },
      { title: 'Good conversation is more than small talk', description: 'You might chat easily with someone new but feel closer once you can both say how your week actually went.' },
      { title: 'You like a goal with room to explore', description: 'If a friend asks you to plan a picnic, you might like knowing the budget and head count but prefer to figure out the rest as you go.' },
    ],
    strengths: [
      { title: 'Putting stray ideas together', description: 'For a community event, you can turn a suggested party game and a list of common questions into an icebreaker that shows guests how the day works.' },
      { title: 'Making it easy to give something a try', description: 'If a team is unsure about changing its newsletter, you can make the idea less daunting by proposing a mock-up of just the opening section.' },
      { title: 'Asking what is really in the way', description: 'When a friend says they are skipping a party, you can ask whether the event sounds dull or they are worried about knowing nobody, then offer help that fits.' },
      { title: 'Keeping what matters when plans change', description: 'If rain cancels a picnic meant for catching up, you can find a quiet café nearby rather than scramble to save the outdoor plan.' },
    ],
    weaknesses: [
      { title: 'Starting too many interesting things', description: 'A new class and a side project can start competing for the same evening. Pick one or two things to move forward this week and put the rest on a later list.' },
      { title: 'Losing steam near the finish', description: 'The first draft may be fun while proofreading and sending it keep slipping. Write down what counts as done and book a separate wrap-up slot when you start.' },
      { title: 'Saying yes before checking the calendar', description: 'An invitation can sound great until you realize it overlaps with another promise. For anything that takes real time, say you will check your schedule and reply that evening.' },
      { title: 'Leaving a good brainstorm without a next step', description: 'A lively planning chat can end without anyone knowing which idea goes first. Use the last minute to name the first task, who will do it, and when you will check in.' },
    ],
  },
  INFJ: {
    traits: [
      { title: 'You pay attention to what goes unsaid', description: 'When a friend keeps joking about being the newest person in the room, you might wonder whether they are still looking for a way to fit in.' },
      { title: 'Purpose matters more than the title', description: 'You might choose a quiet mentoring shift over a more visible role if the shift feels closer to why you volunteered.' },
      { title: 'You like time to put feelings into words', description: 'After a busy family visit, a walk on your own might help you pin down what felt good and what left you uneasy.' },
      { title: 'You think about what a small choice sets up', description: 'When a friend group starts a monthly meetup, you might wonder early on how a newcomer would find their way in six months from now.' },
    ],
    strengths: [
      { title: 'Giving someone a quieter way in', description: 'If a new volunteer hangs back at group briefings, you can check in privately and offer a first shift with one person they already know.' },
      { title: 'Putting a shared purpose into words', description: 'When a reading group gets bogged down in attendance rules, you can bring it back to making reading social and suggest a drop-in format.' },
      { title: 'Planning for a welcome that lasts', description: 'You can turn a friendly first meeting into ongoing support by setting up a buddy system and a check-in after the second visit.' },
      { title: 'Making a principle practical', description: 'If your committee wants to be more accessible, you can turn that intention into a venue checklist that includes step-free access and a quiet space.' },
    ],
    weaknesses: [
      { title: 'Reading too much into a short reply', description: 'A one-word text can leave you replaying yesterday’s conversation. Ask whether now is a busy time instead of trying to settle the meaning on your own.' },
      { title: 'Keeping a need private for too long', description: 'You might keep taking late calls until the arrangement starts to wear on you. Tell the person which evenings work for you before the next call.' },
      { title: 'Waiting for the plan to match the ideal', description: 'A mentoring idea might stall while you try to make it useful for everyone. Run one session with a small group and ask what helped or was missing.' },
      { title: 'Taking on a worry you cannot solve', description: 'After helping a friend talk through a family problem, you might keep checking your phone for updates. Agree on a time to check in tomorrow and mute the chat for the evening.' },
    ],
  },
  ISTJ: {
    traits: [
      { title: 'You like to know what was agreed', description: 'After planning a group trip, you might save the dates, prices, and cancellation terms somewhere you can find them later.' },
      { title: 'Past experience carries weight', description: 'Before changing a recipe for guests, you might remember which version worked in your oven rather than trust a promising photo.' },
      { title: 'A regular rhythm suits you', description: 'Doing the groceries on the same day each week might feel easier than deciding afresh whenever the fridge looks empty.' },
      { title: 'You look at the details before committing', description: 'When a subscription looks cheap, you might check when the introductory price ends before signing up.' },
    ],
    strengths: [
      { title: 'Making a handoff dependable', description: 'Before leaving a shift, you can leave the incoming volunteer a short note on which orders were picked up and which are still waiting.' },
      { title: 'Catching mismatches early', description: 'When a club books a hall, you can catch that the deposit receipt lists a different date before invitations go out.' },
      { title: 'Making a process easy to repeat', description: 'You can turn a busy monthly stock check into a shelf-by-shelf list that a new helper can follow without guessing what was counted.' },
      { title: 'Protecting time for what can go wrong', description: 'When planning a trip to an appointment, you can account for the slow bus transfer and pick an earlier departure rather than count on a perfect connection.' },
    ],
    weaknesses: [
      { title: 'Keeping a routine after it stops helping', description: 'You might keep printing a checklist even though the team now updates it during shifts. Try the shared version for one week and note what gets missed, if anything.' },
      { title: 'Checking low-risk details too often', description: 'You may reread a routine reminder as carefully as a contract. Decide what matters for that message, such as the date and location, and send it after one pass.' },
      { title: 'Letting practical help do all the talking', description: 'You might make dinner for a housemate after a hard day without saying why. Add a simple line like “I know today was rough, so I made enough for both of us.”' },
      { title: 'Being harder on yourself than on the process', description: 'One missed bill might feel like a personal failure when the due date actually changed. Update the reminder and check the next statement rather than reviewing every past payment.' },
    ],
  },
  ISFJ: {
    traits: [
      { title: 'Small details about people stick with you', description: 'While shopping for a gathering, you might remember which friend prefers tea and which one needs the nut-free snacks kept separate.' },
      { title: 'You like helping in practical ways', description: 'When a neighbor is moving, you might feel more drawn to bringing spare boxes than to making a big offer in the group chat.' },
      { title: 'Familiar routines can feel reassuring', description: 'You might look forward to the usual Sunday call partly because nobody has to decide again when or how to catch up.' },
      { title: 'You prefer to help without a fuss', description: 'After a potluck, you might quietly stack plates while the others finish their conversation.' },
    ],
    strengths: [
      { title: 'Making help fit the person', description: 'Instead of bringing a meal at a hectic hour, you can ask when it would help most and leave something easy to reheat.' },
      { title: 'Remembering to follow up', description: 'When a friend mentions a big appointment, you can check in the next day so they do not have to start the conversation again.' },
      { title: 'Keeping a shared routine running', description: 'You can track which shifts a volunteer rota is missing and send a targeted reminder before the same person has to cover again.' },
      { title: 'Noticing what would make a guest more comfortable', description: 'You can spot that a visitor has nowhere to set a bag or charge a phone and make both easy without putting them on the spot.' },
    ],
    weaknesses: [
      { title: 'Waiting for someone to notice you need help', description: 'You might handle cleanup alone while everyone assumes you prefer it that way. Before the meal ends, ask one person to wash and another to dry.' },
      { title: 'Agreeing to help without setting an end time', description: 'Covering an errand once can quietly turn into a weekly commitment. Say which day you can cover and confirm who is taking the following week.' },
      { title: 'A last-minute change can unsettle you', description: 'When the dinner venue changes, you may still be sorting out travel and food needs while others have moved on. Ask for the new address and menu before you confirm.' },
      { title: 'Hearing criticism as disappointment', description: 'A request to update a sign-up sheet can feel personal after a lot of behind-the-scenes work. Ask what information is missing and fix that part first.' },
    ],
  },
  ESTJ: {
    traits: [
      { title: 'You like clear roles', description: 'Before a shared meal, you might want to know who is bringing food, who has a key, and who is staying to tidy up.' },
      { title: 'You start with the facts on the ground', description: 'When a club suggests a bigger event, you might ask how many tables fit before talking about decorations.' },
      { title: 'You prefer standards people can see', description: 'For a shared kitchen, you might favor a short list of closing tasks over a vague request to leave it clean.' },
      { title: 'Finishing the job feels good', description: 'You might enjoy seeing the last box labeled and put away as much as you enjoyed getting a big delivery organized.' },
    ],
    strengths: [
      { title: 'Turning a scramble into a workable routine', description: 'At a busy equipment desk, you can set up separate return and pickup spots so people no longer have to queue twice.' },
      { title: 'Coordinating people on the day', description: 'If a stall is short of help, you can move one person from setup to checkout and tell the rest exactly what can wait.' },
      { title: 'Making a deadline real', description: 'You can turn “order supplies soon” into an order date that gives the team enough time to check the delivery before opening day.' },
      { title: 'Using what happened to improve the next run', description: 'If a sale runs out of small change before lunch, you can record what sold and set a better starting float for the next sale.' },
    ],
    weaknesses: [
      { title: 'Correcting the mistake before hearing the reason', description: 'A late handoff may look careless when the keys were actually locked away. Ask what blocked the handoff before telling someone how to do it next time.' },
      { title: 'Taking a task back too early', description: 'If a new helper files things differently, you might step in even when the records still work. Agree on what must be easy to find and let them choose how to file it.' },
      { title: 'Defaulting to the usual method', description: 'A sign-in process that works for 20 people may jam at 80. Try the proposed alternative during the first half hour and compare how long the line gets.' },
      { title: 'Sounding sharper than you intend', description: 'In a rush, “That is wrong” may make a teammate hesitate to ask questions. Name the specific fix, such as putting the date in the subject line, and explain why it matters.' },
    ],
  },
  ESFJ: {
    traits: [
      { title: 'You enjoy keeping people in touch', description: 'You might be the one who checks when everyone is free after the group chat goes quiet for a few weeks.' },
      { title: 'You notice how welcome a room feels', description: 'At a birthday dinner, you might think about whether the two guests who know only the host will have someone to sit with.' },
      { title: 'Shared traditions can mean a lot', description: 'You might look forward to the same birthday cake each year because the little ritual makes the gathering feel like yours.' },
      { title: 'You like an invitation with useful details', description: 'When you send one, you might include the buzzer number and say whether people should bring anything.' },
    ],
    strengths: [
      { title: 'Giving people an easy opening', description: 'If someone arrives alone, you can introduce them to a guest who shares their interest instead of leaving them to join a conversation cold.' },
      { title: 'Organizing help without duplication', description: 'For a neighbor recovering from an injury, you can coordinate drop-offs so they get meals through the week rather than three on Tuesday.' },
      { title: 'Keeping everyone in the loop', description: 'When a venue changes, you can reach the guests who rarely check the group chat and send everyone the right directions.' },
      { title: 'Getting an awkward group moving', description: 'When a gathering stalls after dinner, you can offer a simple group activity and make it easy for people to join in or sit it out.' },
    ],
    weaknesses: [
      { title: 'Taking silence as a sign nobody liked it', description: 'A quiet group chat after an event might make you wonder what went wrong. Ask one guest a specific question, such as whether the start time worked.' },
      { title: 'Avoiding a small disagreement until it grows', description: 'If the same person keeps arriving late to carpool, you might let it slide to keep things friendly. Agree on a departure time and how long the car will wait.' },
      { title: 'Volunteering for more than you can enjoy', description: 'You might offer to host, cook, and clean for the same gathering. Pick the one job you want and ask two people to take the others before confirming.' },
      { title: 'Treating a preference as a group rule', description: 'You might assume everyone still wants a gift exchange because it is what the group usually does. Offer a no-gift option in a quick poll before anyone starts shopping.' },
    ],
  },
  ISTP: {
    traits: [
      { title: 'You like to see how things fit', description: 'When a drawer starts sticking, you might pull it out and look at the runners before reading the assembly booklet again.' },
      { title: 'Learning by doing feels natural', description: 'With a new photo editor, you might open a spare image and try the controls rather than watch a full tutorial first.' },
      { title: 'You notice small changes in how things work', description: 'You might catch that a printer only jams when the paper tray is nearly empty, even if it sounds much the same every time.' },
      { title: 'You like room to choose your method', description: 'For a small repair, you might prefer to hear what needs to work again and decide for yourself which tool to reach for.' },
    ],
    strengths: [
      { title: 'Narrowing down what failed', description: 'If a monitor goes dark, you can check the input, socket, and cable one at a time instead of buying a replacement first.' },
      { title: 'Finding a workable fix with what is nearby', description: 'When a recipe calls for a rolling pin you do not have, you can use a clean, smooth bottle and still get the dough evenly rolled.' },
      { title: 'Staying useful when something goes wrong', description: 'If a drink spills at a potluck, you can clear a path, move the food to a dry surface, and get the cleanup started while others reorganize.' },
      { title: 'Knowing when a small fix will do', description: 'You can check whether a lamp simply needs a fresh bulb and save the cost of replacing the whole thing.' },
    ],
    weaknesses: [
      { title: 'Leaving maintenance until something stops', description: 'A bike can feel fine right up until the tires are too soft for the morning ride. Set a monthly reminder to check tire pressure and brakes.' },
      { title: 'Fixing first when someone wants to talk', description: 'If a housemate is upset about a broken appliance, you might jump straight to solutions. Acknowledge the hassle and ask whether they want to talk or troubleshoot.' },
      { title: 'Choosing the quick fix without a follow-up', description: 'A spare charger can get you through the day while the unreliable cable stays in circulation. Label the faulty one and set a date to replace or recycle it.' },
      { title: 'Keeping your method in your head', description: 'Once a projector works, you might move on while the next volunteer still has no idea which setting fixed it. Leave a two-line note with the input and menu path.' },
    ],
  },
  ISFP: {
    traits: [
      { title: 'You take in how a place feels', description: 'At a café, the noise level and afternoon light might matter as much as what is on the menu.' },
      { title: 'Personal touches matter to you', description: 'You might make a birthday card by hand because you want it to feel right for that friend, not because a shop is hard to get to.' },
      { title: 'You like some blank space in the day', description: 'On a day off, you might set out with one destination and leave room to stop at a market you pass along the way.' },
      { title: 'You care in quiet, tangible ways', description: 'If a friend has a rough week, you might leave their favorite pastry at the door rather than ask them to explain everything right away.' },
    ],
    strengths: [
      { title: 'Making a space feel more comfortable', description: 'You can turn a harshly lit corner into a cozy reading spot by moving a chair closer to the window and adding a small lamp.' },
      { title: 'Finding another use for what you have', description: 'If wrapping paper runs out, you can turn a clean paper bag and spare ribbon into something that looks deliberately chosen.' },
      { title: 'Making company easy to accept', description: 'When a friend wants to get out but does not feel like talking, you can suggest a grocery run together instead of making them explain how they are doing.' },
      { title: 'Adjusting to the pace of the moment', description: 'If a busy street fair overwhelms your group, you can spot a quieter route with places to pause without giving up on the outing.' },
    ],
    weaknesses: [
      { title: 'Keeping a preference to yourself', description: 'You might agree to a loud restaurant even though you know it will be hard to talk there. Name one thing you need, such as a quiet table, and offer a second venue.' },
      { title: 'Putting off an awkward message', description: 'A disappointing draft can sit unsent while you look for a gentler way to respond. Send one thing that works and one specific change you need by Friday.' },
      { title: 'Leaving too many details until the day', description: 'An open weekend plan may leave you without a ride home. Book the last leg first and keep the afternoon flexible.' },
      { title: 'Taking a note on your work personally', description: 'A request to change the colors on a flyer can feel like a rejection of the design. Ask what needs to be easier to read and test that change on one section.' },
    ],
  },
  ESTP: {
    traits: [
      { title: 'You like to get a feel for things firsthand', description: 'Before buying a used bike, you might value a short ride around the block more than a long list of specs.' },
      { title: 'You notice an opening in the moment', description: 'At a crowded market, you might spot that a vendor is about to reopen a second till and head that way before the line forms.' },
      { title: 'A little unpredictability can be fun', description: 'You might be more excited to try a pickup game with new players than to repeat the same drills every Saturday.' },
      { title: 'You talk in terms of what can happen now', description: 'When a train is delayed, you might ask who can catch the bus around the corner instead of guessing how long the delay will last.' },
    ],
    strengths: [
      { title: 'Making a quick call with what you can see', description: 'When guests start backing up at check-in, you can spot that most are just waiting for badges and set up a separate pickup line.' },
      { title: 'Negotiating a workable compromise', description: 'If a seller will not lower the price on a used desk, you can offer to collect it that afternoon in exchange for keeping the matching chair.' },
      { title: 'Putting available people and materials to work', description: 'When signs for a school fair fail to arrive, you can get two friends with cardboard and markers to cover the busiest entrances first.' },
      { title: 'Getting a stalled group to try something', description: 'If a team spends too long debating a new display, you can set up one table and ask the first few visitors what they actually notice.' },
    ],
    weaknesses: [
      { title: 'Moving before checking the catch', description: 'A cheap venue can look like an easy win until you see the required deposit. Before booking, check the total cost, cancellation terms, and who has to sign.' },
      { title: 'Losing track of the follow-up', description: 'You might settle a pickup time in person and forget to send the address. Put the time, address, and contact in one message before walking away.' },
      { title: 'Doing what works today at the expense of next week', description: 'Calling in the same friend to cover a shift may solve tonight and leave them doing it again on Friday. Thank them, then schedule the uncovered shifts before the week ends.' },
      { title: 'Moving past a reaction too quickly', description: 'After changing the rules mid-game, you might be ready to play while someone else still thinks it was unfair. Pause and ask the group which rule should apply from the next round.' },
    ],
  },
  ESFP: {
    traits: [
      { title: 'You enjoy sharing the moment', description: 'A song you love might feel even better when a friend is there to sing the chorus with you.' },
      { title: 'You show enjoyment openly', description: 'At a street performance, you might be quick to clap or laugh when something lands instead of keeping your reaction to yourself.' },
      { title: 'You remember what an experience felt like', description: 'After a meal out, you might remember the crunch of the bread and how easy it was to hear everyone around the table.' },
      { title: 'You like leaving plans a little loose', description: 'On a day out with friends, you might choose the first stop together and see what the group feels like doing after lunch.' },
    ],
    strengths: [
      { title: 'Getting people comfortable enough to join in', description: 'When everyone is shy at karaoke, you can start with a song the group knows and invite a few people to sing the chorus from their seats.' },
      { title: 'Reading the energy in real time', description: 'If conversation fades at a party, you can tell when it would help to turn the music down rather than launch another noisy game.' },
      { title: 'Making an experience clearer for newcomers', description: 'At a tasting table, you can demonstrate how visitors can sample the food and give them a quick way to ask about ingredients.' },
      { title: 'Keeping a change of plan enjoyable', description: 'If the outdoor movie is canceled, you can turn the snacks and blankets you already have into a movie night at home.' },
    ],
    weaknesses: [
      { title: 'Buying while the excitement is fresh', description: 'An outfit can feel essential in the shop even if you have nowhere to wear it. Take a photo, leave without buying, and see if you still want it tomorrow.' },
      { title: 'Putting quiet admin last', description: 'Photos from a get-together might get posted before anyone shares the receipts. Spend ten minutes sending the cost split before opening the photo album.' },
      { title: 'Letting the next fun plan crowd out an older one', description: 'A new invitation can make it easy to forget the class you planned to attend every week. Put those sessions in your calendar and check it before accepting.' },
      { title: 'Trying to lift a mood that needs space', description: 'A joke might be your first instinct when a friend is upset. Ask whether they want a distraction or would rather talk, then follow their lead.' },
    ],
  },
  INFP: {
    traits: [
      { title: 'You check whether a choice feels right to you', description: 'When picking a volunteer project, you might choose the small cause you care about over the one that would look better on paper.' },
      { title: 'Ordinary moments can spark stories', description: 'A note left inside a used book might have you imagining the person who wrote it and what they hoped the reader would understand.' },
      { title: 'You like room to find your own words', description: 'After a lively debate, you might prefer a quiet walk before deciding what you actually think.' },
      { title: 'You listen for the feeling behind the story', description: 'When a friend describes an argument over dishes, you might pay as much attention to whether they felt taken for granted as to who left the sink full.' },
    ],
    strengths: [
      { title: 'Listening without rushing to solve', description: 'When a friend is torn about moving, you can make room for both excitement and grief before asking what support would help.' },
      { title: 'Making an abstract idea feel personal', description: 'For a library fundraiser, you can tell the story of a first library card instead of relying only on budget figures.' },
      { title: 'Holding on to the point of a project', description: 'If a donation drive turns into a contest over totals, you can bring the group back to what the recipients actually asked for.' },
      { title: 'Making room for a different path', description: 'If someone cannot come to a writing group in person, you can suggest trading voice notes so they can still share work without changing the meeting for everyone.' },
    ],
    weaknesses: [
      { title: 'Waiting for a draft to feel exactly right', description: 'A sincere thank-you note might stay unsent while you look for the perfect wording. Write down one thing the person did and why it mattered, then send those two lines.' },
      { title: 'Putting off a choice that feels bigger than it is', description: 'You might spend weeks trying to pick the right class for a new hobby. Try one drop-in session before paying for a full course.' },
      { title: 'Staying quiet about a recurring annoyance', description: 'A friend’s repeated last-minute cancellations might bother you more than they realize. Bring up one recent example and ask them to confirm by noon next time.' },
      { title: 'Letting one edit color the whole piece', description: 'Feedback on a confusing paragraph might make you doubt a story you still like. Mark the exact spot the reader got lost and revise only that passage on your first pass.' },
    ],
  },
} satisfies Record<MBTIType, TypeOverview>;
