import { SlashCommandBuilder } from "discord.js";

export const command = new SlashCommandBuilder()
  .setName("info")
  .setDescription("Get bot info");

export async function execute(interaction) {
  await interaction.reply("🤖 I am a custom embed bot, created to send cool embeds with buttons!");
}
