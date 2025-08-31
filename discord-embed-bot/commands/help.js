import { SlashCommandBuilder } from "discord.js";

export const command = new SlashCommandBuilder()
  .setName("help")
  .setDescription("Show available commands");

export async function execute(interaction) {
  await interaction.reply("📜 Available commands: `/embed`, `/help`, `/info`");
}
