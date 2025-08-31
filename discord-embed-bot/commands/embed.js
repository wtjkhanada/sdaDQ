import { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

export const command = new SlashCommandBuilder()
  .setName("embed")
  .setDescription("Send the payment embed with button");

export async function execute(interaction) {
  const embed = new EmbedBuilder()
    .setColor(0xE6B800)
    .setDescription("WANT TO USE THESE?\n(Credit / Debit Card)\n(Crypto Currency)\n(PayPal)\n(Apple Pay)\n(Google Pay)\nHead over to the website -");

  const button = new ButtonBuilder()
    .setLabel("Website")
    .setStyle(ButtonStyle.Link)
    .setURL("https://www.virox.live/");

  const row = new ActionRowBuilder().addComponents(button);

  await interaction.reply({ embeds: [embed], components: [row] });
}
