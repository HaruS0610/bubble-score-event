namespace bubbleScoreEvent {
    let lastScore = 0
    let handler: (() => void) = null
    let started = false

    /**
     * スコアが増えたとき
     */
    //% block="スコアが増えたとき"
    export function onScoreIncreased(action: () => void) {
        handler = action

        if (!started) {
            started = true
            lastScore = info.score()

            game.onUpdate(function () {
                if (info.score() > lastScore) {
                    lastScore = info.score()

                    if (handler) {
                        handler()
                    }
                }
            })
        }
    }
}
