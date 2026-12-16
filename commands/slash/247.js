const colors = require("colors");
const { EmbedBuilder } = require("discord.js");
const SlashCommand = require("../../lib/SlashCommand");

const command = new SlashCommand()
	.setName("247")
	.setDescription("Prevents the bot from ever disconnecting from a VC (toggle)")
	.setDescriptionLocalizations({
		'es-ES': 'Evita que el bot se desconecte de un VC (alternar)',
  	})
	.setRun(async (client, interaction, options) => {
		let channel = await client.getChannel(client, interaction);
		if (!channel) {
			return;
		}
		
		let player;
		if (client.manager) {
			player = client.manager.players.get(interaction.guild.id);
		} else {
			return interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor(0xff0000)
						.setDescription("El servidor de música no está conectado"),
				],
			});
		}
		
		if (!player) {
			return interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor(0xff0000)
						.setDescription("No hay nada para jugar las 24 horas del día, los 7 días de la semana."),
				],
				flags: 64,
			});
		}
		
		let twentyFourSevenEmbed = new EmbedBuilder().setColor(
			client.config.embedColor,
		);
		const twentyFourSeven = player.get("twentyFourSeven");
		
		if (!twentyFourSeven || twentyFourSeven === false) {
			player.set("twentyFourSeven", true);
		} else {
			player.set("twentyFourSeven", false);
		}
		twentyFourSevenEmbed
		  .setDescription(`**El modo 24/7** \`${!twentyFourSeven ? "Encendido" : "Apagado"}\``)
		  .setFooter({
		    text: `El bot ${!twentyFourSeven ? "permanecerá" : "ya no permanecerá"} conectado al canal de voz las 24 horas del día, los 7 días de la semana.`
      });
		client.warn(
			`Reproductor: ${ player.options.guildId } | [${ colors.blue(
				"24/7",
			) }] has been [${ colors.blue(
				!twentyFourSeven? "ENABLED" : "DISABLED",
			) }] in ${
				client.guilds.cache.get(player.options.guildId)
					? client.guilds.cache.get(player.options.guildId).name
					: "un servidor"
			}`,
		);
		
		if (!player.playing && (player.queue.length + (player.queue.current ? 1 : 0)) === 0 && twentyFourSeven) {
			await client.clearVoiceStatus(player.voiceChannelId || player.options.voiceChannelId);
			player.destroy();
		}
		
		return interaction.reply({ embeds: [twentyFourSevenEmbed] });
	});

module.exports = command;
// check above message, it is a little bit confusing. and erros are not handled. probably should be fixed.
// ok use catch ez kom  follow meh ;_;
// the above message meaning error, if it cant find it or take too long the bot crashed
// play commanddddd, if timeout or takes 1000 years to find song it crashed
// OKIE, leave the comment here for idk
// Comment very useful, 247 good :+1:
// twentyFourSeven = best;
