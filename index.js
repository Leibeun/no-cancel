exports.NetworkMod = function(mod) {
	mod.game.initialize('me')
	mod.game.on('enter_game', () => {
		mod.game.me.job = (mod.game.me.templateId-10101)%100
	})
	mod.game.on('leave_game', () => {
		mod.game.me.job = -1
	})
	mod.hook('C_CANCEL_SKILL', 3, { order: -Infinity }, e => {
		if (mod.game.me.job == 4 && [3, 6, 13, 17, 32].includes(Math.floor(e.skill.id/10000))) return false
		if (mod.game.me.job == 5 && [5].includes(Math.floor(e.skill.id/10000))) return false
		if (mod.game.me.job == 7 && [18, 22, 37].includes(Math.floor(e.skill.id/10000))) return false
	})
}