// @ts-check

import { VisualNovelEngine } from './engine.js';

/**
 * Single source of truth for story-specific state fields.
 * Add new values here when your story needs to remember
 * stats, clues, items, or which conversations already happened.
 */
const storyInitialState = {
    havebook: false,
    storyEnding: /** @type {'good' | 'bad' | null} */ (null),
};

/**
 * @typedef {typeof storyInitialState} StoryState
 */

/**
 * @typedef {Omit<import('./engine.js').VisualNovelEngine, 'initialState' | 'state' | 'setState' | 'resetState'> & {
 *   initialState: StoryState,
 *   state: StoryState,
 *   setState: (updates?: Partial<StoryState>) => StoryState,
 *   resetState: () => StoryState,
 * }} StoryEngine
 */

/**
 * @typedef {(game: StoryEngine, details: import('./engine.js').EngineActionDetails) => (string | void | null)} StoryAction
 * @typedef {(game: StoryEngine, context: import('./engine.js').EngineConditionContext) => boolean} StoryCondition
 */

// A condition is used by HTML attributes like `data-visible-if`.
// Return `true` when an element should be visible, and `false` when it should be hidden.
/** @type {Record<string, StoryCondition>} */
const storyConditions = {
    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    shouldShowPhone(game) {
        return !game.state.clueFoundPhoneMessage;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    shouldShowMug(game) {
        return !game.state.clueFoundGarden;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    shouldShowBackpack(game) {
        return !game.state.storyCheckedBackpack;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    shouldShowHeadphones(game) {
        return !game.state.itemHasHeadphones;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    shouldShowShoes(game) {
        return !game.state.itemHasShoes;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    shouldShowNotepad(game) {
        return !game.state.itemHasNotepad;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    canLeaveLivingRoom(game) {
        return game.state.clueFoundGarden || game.state.statFocus >= 2;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    canGoToPark(game) {
        return game.state.talkedToJessica && game.state.itemHasHeadphones;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    canOfferSupportChoice(game) {
        return game.state.itemHasNotepad && game.state.statTrust >= 2;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    foundPhoneMessage(game) {
        return game.state.clueFoundPhoneMessage;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    blamedSomeone(game) {
        return game.state.storyAccusedSomeone;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    stayedFocused(game) {
        return game.state.statFocus >= 3;
    },

    /**
     * @param {StoryEngine} game
     * @returns {boolean}
     */
    canGoNext(game) {
        return game.state.havebook;
    },
};

// `storyActions` is where you add custom JavaScript for your story.
// Each action is a named function that HTML can call from `data-run="..."`.
// Actions can read `game.state`, save values with `game.setState(...)`,
// update the dialog, play audio, or return a scene id to move somewhere else.
/** @type {Record<string, StoryAction>} */
const storyActions = {
    /**
     * @param {StoryEngine} game
     * @returns {string}
     */
    restartStory(game) {
        game.stopAllAudio();
        game.resetState();
        return 'intro-scene';
    },
    startGame(game) {
        game.goTo('intro-scene');
    },
    goHome(game) {
        window.location.href = 'index.html';
    },
    /**
     * @param {StoryEngine} game
     * @returns {void}
     */
//intro
    book(game) {
        game.setState({ havebook: true });
        game.setDialog('Dig', 'Godt, her er den.');
        return 'library-scene';
    },
//place to go - map
    nosiBay(game) {
        return 'nosibay';
    },
    Capital(game) {
        return 'capital';
    },
    Signstall(game) {
        return 'signstall';
    },
    Barendland(game) {
        return 'barendland';
    },
//endings - capital
    Pretty(game) {
        return 'pretty';
    },
    Great(game) {
        return 'great';
    },
    Symbol(game) {
        return 'symbol';
    },
    /**
     * @param {StoryEngine} game
     * @returns {void}
     */

};
document
    .getElementById("start")
    .addEventListener("click", () => {

        document
            .querySelector(".app-shell")
            .style.display = "block";
    });



VisualNovelEngine.boot({
    // Change this if you want the story to begin in another scene from game.html.
    startSceneId: 'start',
    initialState: storyInitialState,
    conditions: /** @type {Record<string, import('./engine.js').EngineCondition>} */ (
        storyConditions
    ),
    actions: /** @type {Record<string, import('./engine.js').EngineAction>} */ (
        storyActions
    ),
});