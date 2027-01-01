# Run this script to pull the most recent changes to the project.
# This includes the version of Scribe-i18n keys and related files on the project's main.
# macOS: sh update_project_and_submodules.sh
# Linux: bash update_project_and_submodules.sh
# Windows: Run the command below.
git pull origin main
git submodule update --init --recursive
