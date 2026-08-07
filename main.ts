namespace bubbleScoreEvent {
    let lastScore = 0
    let handler: (() => void) = null
    let started = false
    let waiting = false
    let lastIncreaseTime = 0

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

                    // スコアが増えたことを記録
                    lastIncreaseTime = game.runtime()

                    if (!waiting) {
                        waiting = true
                    }
                }

                // スコアが増えなくなってから100ms後に1回だけ実行
                if (waiting && game.runtime() - lastIncreaseTime >= 100) {
                    waiting = false

                    if (handler) {
                        handler()
                    }
                }
            })
        }
    }
}
